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
        message: error.toString()
      }));
    }
  </script>
</body>
</html>
`;
