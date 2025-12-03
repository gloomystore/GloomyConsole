// Babel standalone을 인라인으로 포함한 실행 환경 HTML
// 주의: 이 파일은 빌드 시 babel.min.js 내용을 인라인해야 함

export const getExecutionHtml = (code: string, babelSource: string) => `
<!DOCTYPE html>
<html>
<head>
  <meta charset="UTF-8">
  <script>${babelSource}</script>
</head>
<body>
  <script>
    try {
      const originalLog = console.log;
      const originalError = console.error;
      const originalWarn = console.warn;

      console.log = (...args) => {
        window.ReactNativeWebView.postMessage(JSON.stringify({
          type: 'log',
          message: args.map(a => {
            if (typeof a === 'object') {
              try { return JSON.stringify(a, null, 2); } catch(e) { return String(a); }
            }
            return String(a);
          }).join(' ')
        }));
        originalLog.apply(console, args);
      };

      console.error = (...args) => {
        window.ReactNativeWebView.postMessage(JSON.stringify({
          type: 'error',
          message: args.map(a => String(a)).join(' ')
        }));
        originalError.apply(console, args);
      };

      console.warn = (...args) => {
        window.ReactNativeWebView.postMessage(JSON.stringify({
          type: 'warn',
          message: args.map(a => String(a)).join(' ')
        }));
        originalWarn.apply(console, args);
      };

      const transformed = Babel.transform(${JSON.stringify(code)}, {
        presets: ['env']
      }).code;

      eval(transformed);

      window.ReactNativeWebView.postMessage(JSON.stringify({
        type: 'complete'
      }));

    } catch (error) {
      window.ReactNativeWebView.postMessage(JSON.stringify({
        type: 'error',
        message: error.toString()
      }));
    }
  </script>
</body>
</html>
`;

// Babel 없이 직접 실행하는 버전 (ES6+ 지원하는 WebView에서)
export const getDirectExecutionHtml = (code: string) => `
<!DOCTYPE html>
<html>
<head>
  <meta charset="UTF-8">
</head>
<body>
  <script>
    try {
      const originalLog = console.log;
      const originalError = console.error;
      const originalWarn = console.warn;

      // 객체를 구조화된 형태로 직렬화 (순환 참조 처리)
      const serializeValue = (value, depth = 0, seen = new WeakSet()) => {
        if (depth > 10) return { type: 'string', value: '[Max depth reached]' };

        if (value === null) return { type: 'null', value: 'null' };
        if (value === undefined) return { type: 'undefined', value: 'undefined' };

        const valueType = typeof value;

        if (valueType === 'string') return { type: 'string', value: value };
        if (valueType === 'number') return { type: 'number', value: String(value) };
        if (valueType === 'boolean') return { type: 'boolean', value: String(value) };
        if (valueType === 'symbol') return { type: 'symbol', value: value.toString() };
        if (valueType === 'bigint') return { type: 'bigint', value: value.toString() + 'n' };
        if (valueType === 'function') return { type: 'function', value: 'ƒ ' + (value.name || 'anonymous') };

        if (valueType === 'object') {
          // 순환 참조 체크
          if (seen.has(value)) return { type: 'string', value: '[Circular]' };
          seen.add(value);

          // Array
          if (Array.isArray(value)) {
            return {
              type: 'array',
              value: 'Array(' + value.length + ')',
              length: value.length,
              children: value.map((item, index) => ({
                key: String(index),
                ...serializeValue(item, depth + 1, seen)
              }))
            };
          }

          // Date
          if (value instanceof Date) {
            return { type: 'date', value: value.toISOString() };
          }

          // RegExp
          if (value instanceof RegExp) {
            return { type: 'regexp', value: value.toString() };
          }

          // Error
          if (value instanceof Error) {
            return {
              type: 'error',
              value: value.name + ': ' + value.message,
              children: [
                { key: 'name', type: 'string', value: value.name },
                { key: 'message', type: 'string', value: value.message },
                { key: 'stack', type: 'string', value: value.stack || '' }
              ]
            };
          }

          // Map
          if (value instanceof Map) {
            const entries = [];
            value.forEach((v, k) => {
              entries.push({
                key: serializeValue(k, depth + 1, seen).value,
                ...serializeValue(v, depth + 1, seen)
              });
            });
            return { type: 'map', value: 'Map(' + value.size + ')', children: entries };
          }

          // Set
          if (value instanceof Set) {
            const entries = [];
            let i = 0;
            value.forEach(v => {
              entries.push({ key: String(i++), ...serializeValue(v, depth + 1, seen) });
            });
            return { type: 'set', value: 'Set(' + value.size + ')', children: entries };
          }

          // Plain Object
          const keys = Object.keys(value);
          const proto = Object.getPrototypeOf(value);
          const constructorName = proto && proto.constructor ? proto.constructor.name : 'Object';

          return {
            type: 'object',
            value: constructorName === 'Object' ? '{...}' : constructorName,
            children: keys.map(key => {
              try {
                return { key, ...serializeValue(value[key], depth + 1, seen) };
              } catch (e) {
                return { key, type: 'string', value: '[Error reading property]' };
              }
            })
          };
        }

        return { type: 'unknown', value: String(value) };
      };

      const sendLog = (type, args) => {
        const data = args.map(arg => serializeValue(arg));
        window.ReactNativeWebView.postMessage(JSON.stringify({
          type: type,
          data: data,
          message: args.map(a => {
            if (typeof a === 'object' && a !== null) {
              try { return JSON.stringify(a); } catch(e) { return String(a); }
            }
            return String(a);
          }).join(' ')
        }));
      };

      console.log = (...args) => {
        sendLog('log', args);
        originalLog.apply(console, args);
      };

      console.error = (...args) => {
        sendLog('error', args);
        originalError.apply(console, args);
      };

      console.warn = (...args) => {
        sendLog('warn', args);
        originalWarn.apply(console, args);
      };

      console.info = (...args) => {
        sendLog('info', args);
        originalLog.apply(console, args);
      };

      // ES6+ 직접 실행 (WebView가 지원하는 경우)
      (function() {
        ${code}
      })();

      window.ReactNativeWebView.postMessage(JSON.stringify({
        type: 'complete'
      }));

    } catch (error) {
      window.ReactNativeWebView.postMessage(JSON.stringify({
        type: 'error',
        message: error.toString(),
        data: [{
          type: 'error',
          value: error.name + ': ' + error.message,
          children: [
            { key: 'name', type: 'string', value: error.name },
            { key: 'message', type: 'string', value: error.message },
            { key: 'stack', type: 'string', value: error.stack || '' }
          ]
        }]
      }));
    }
  </script>
</body>
</html>
`;
