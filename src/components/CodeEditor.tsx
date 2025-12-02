import React, { useRef, useEffect, useMemo } from 'react';
import { View, StyleSheet } from 'react-native';
import { WebView } from 'react-native-webview';
import { useTheme } from '../context/ThemeContext';
import { getEditorHtml } from '../assets/editorHtml';

interface CodeEditorProps {
  initialCode: string;
  onCodeChange: (code: string) => void;
}

const CodeEditor: React.FC<CodeEditorProps> = ({
  initialCode,
  onCodeChange,
}) => {
  const { colors, theme } = useTheme();
  const webViewRef = useRef<WebView>(null);
  const onCodeChangeRef = useRef(onCodeChange);

  // onCodeChange 콜백 업데이트 (리렌더 없이)
  useEffect(() => {
    onCodeChangeRef.current = onCodeChange;
  }, [onCodeChange]);

  // 에디터 HTML - 테마 적용
  const editorHTML = useMemo(() => getEditorHtml(initialCode, theme), [initialCode, theme]);

  const handleMessage = (event: any) => {
    try {
      const data = JSON.parse(event.nativeEvent.data);

      if (data.type === 'codeChange') {
        // 최신 콜백 사용 (리렌더 없이)
        onCodeChangeRef.current(data.code);
      } else if (data.type === 'ready') {
        console.log('Code Editor ready');
      } else if (data.type === 'getCodeResponse') {
        // 필요시 처리
      }
    } catch (error) {
      console.error('Error parsing message:', error);
    }
  };

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      <WebView
        ref={webViewRef}
        key={theme} // 테마 변경 시 WebView 재생성
        source={{ html: editorHTML }}
        onMessage={handleMessage}
        javaScriptEnabled={true}
        domStorageEnabled={true}
        originWhitelist={['*']}
        style={styles.webview}
        scrollEnabled={true}
        nestedScrollEnabled={true}
        androidLayerType="hardware"
        webviewDebuggingEnabled={__DEV__} // 개발 모드에서만 디버깅 허용
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  webview: {
    flex: 1,
    backgroundColor: 'transparent',
  },
});

export default CodeEditor;
