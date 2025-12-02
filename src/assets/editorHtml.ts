import { darkColors, lightColors, ThemeColors } from '../theme/colors';
import { CODEMIRROR_BUNDLE } from './codemirrorBundle';

// 다크/라이트 테마 신택스 하이라이팅 색상
const darkSyntax = {
  keyword: '#9d8cff',
  string: '#a8d4a8',
  number: '#ffc078',
  comment: '#6a6a78',
  variable: '#e8e8ec',
  function: '#74c0fc',
  operator: '#e8e8ec',
  punctuation: '#8a8a94',
  bool: '#ff8b8b',
};

const lightSyntax = {
  keyword: '#7b68ee',
  string: '#2e8b57',
  number: '#d2691e',
  comment: '#808080',
  variable: '#1a1a1e',
  function: '#0066cc',
  operator: '#1a1a1e',
  punctuation: '#555555',
  bool: '#dc143c',
};

// CodeMirror 6 에디터 HTML (완전 오프라인)
export const getEditorHtml = (initialCode: string, theme: 'dark' | 'light' = 'dark') => {
  const colors: ThemeColors = theme === 'dark' ? darkColors : lightColors;
  const syntax = theme === 'dark' ? darkSyntax : lightSyntax;

  return `
<!DOCTYPE html>
<html>
<head>
  <meta name="viewport" content="width=device-width, initial-scale=1.0, maximum-scale=1.0, user-scalable=no">
  <style>
    * { margin: 0; padding: 0; box-sizing: border-box; }
    html, body {
      height: 100%;
      overflow: hidden;
      background: ${colors.background};
    }
    #editor {
      width: 100%;
      height: 100%;
    }
    /* CodeMirror 테마 커스텀 */
    .cm-editor {
      height: 100%;
      font-size: 14px;
      font-family: 'Courier New', Courier, monospace;
    }
    .cm-editor.cm-focused {
      outline: none;
    }
    .cm-scroller {
      overflow: auto;
      font-family: 'Courier New', Courier, monospace;
    }
    .cm-content {
      caret-color: ${colors.accent};
      padding: 12px 0;
    }
    .cm-line {
      padding: 0 12px 0 4px;
    }
    .cm-gutters {
      background: ${colors.surface};
      border-right: 1px solid ${colors.border};
      color: ${colors.textSecondary};
    }
    .cm-activeLineGutter {
      background: ${colors.surfaceLight};
      color: ${colors.accent};
    }
    .cm-activeLine {
      background: ${colors.surface}40;
    }
    .cm-selectionBackground {
      background: ${colors.accentMuted}50 !important;
    }
    .cm-cursor {
      border-left-color: ${colors.accent};
    }
    /* Syntax highlighting */
    .cm-editor .tok-keyword { color: ${syntax.keyword} !important; }
    .cm-editor .tok-string, .cm-editor .tok-string2 { color: ${syntax.string} !important; }
    .cm-editor .tok-number { color: ${syntax.number} !important; }
    .cm-editor .tok-comment { color: ${syntax.comment} !important; font-style: italic; }
    .cm-editor .tok-variableName { color: ${syntax.variable} !important; }
    .cm-editor .tok-variableName.tok-definition { color: ${syntax.function} !important; }
    .cm-editor .tok-typeName { color: ${syntax.function} !important; }
    .cm-editor .tok-propertyName { color: ${syntax.function} !important; }
    .cm-editor .tok-operator { color: ${syntax.operator} !important; }
    .cm-editor .tok-punctuation { color: ${syntax.punctuation} !important; }
    .cm-editor .tok-bool { color: ${syntax.bool} !important; }
    .cm-editor .tok-null { color: ${syntax.bool} !important; }
    .cm-editor { color: ${colors.textPrimary}; background: ${colors.background}; }
    /* CodeMirror 기본 하이라이트 오버라이드 */
    .cm-editor .ͼ1 { background: transparent !important; }
    .cm-editor .ͼ2 { background: transparent !important; }
    .cm-editor .ͼc { color: ${syntax.comment} !important; }
    .cm-editor .ͼd { color: ${syntax.keyword} !important; }
    .cm-editor .ͼe { color: ${syntax.variable} !important; }
    .cm-editor .ͼf { color: ${syntax.function} !important; }
    .cm-editor .ͼg { color: ${syntax.function} !important; }
    .cm-editor .ͼi { color: ${syntax.number} !important; }
    .cm-editor .ͼj { color: ${syntax.string} !important; }
    .cm-editor .ͼl { color: ${syntax.bool} !important; }
  </style>
</head>
<body>
  <div id="editor"></div>
  <script>${CODEMIRROR_BUNDLE}</script>
  <script>
    (function() {
      const {
        EditorState, EditorView, keymap, lineNumbers,
        highlightActiveLine, highlightActiveLineGutter,
        javascript, defaultKeymap, history, historyKeymap, indentWithTab,
        autocompletion, completionKeymap, syntaxHighlighting, defaultHighlightStyle, bracketMatching
      } = window.CodeMirrorBundle;

      const initialCode = ${JSON.stringify(initialCode)};

      // 코드 변경 리스너
      const updateListener = EditorView.updateListener.of((update) => {
        if (update.docChanged) {
          clearTimeout(window.debounceTimer);
          window.debounceTimer = setTimeout(() => {
            window.ReactNativeWebView.postMessage(JSON.stringify({
              type: 'codeChange',
              code: update.state.doc.toString()
            }));
          }, 300);
        }
      });

      const state = EditorState.create({
        doc: initialCode,
        extensions: [
          lineNumbers(),
          highlightActiveLine(),
          highlightActiveLineGutter(),
          history(),
          bracketMatching(),
          autocompletion(),
          javascript(),
          syntaxHighlighting(defaultHighlightStyle),
          keymap.of([
            ...defaultKeymap,
            ...historyKeymap,
            ...completionKeymap,
            indentWithTab,
          ]),
          updateListener,
          EditorView.theme({
            '&': { height: '100%' },
            '.cm-scroller': { overflow: 'auto' },
          }),
        ],
      });

      const view = new EditorView({
        state,
        parent: document.getElementById('editor'),
      });

      // 외부 명령 수신
      window.addEventListener('message', (event) => {
        try {
          const data = JSON.parse(event.data);
          if (data.type === 'setCode') {
            view.dispatch({
              changes: { from: 0, to: view.state.doc.length, insert: data.code }
            });
          } else if (data.type === 'getCode') {
            window.ReactNativeWebView.postMessage(JSON.stringify({
              type: 'getCodeResponse',
              code: view.state.doc.toString()
            }));
          }
        } catch (e) {}
      });

      window.ReactNativeWebView.postMessage(JSON.stringify({ type: 'ready' }));
    })();
  </script>
</body>
</html>
`;
};
