import React, { useRef, useEffect, useMemo } from 'react';
import { View, StyleSheet, Platform } from 'react-native';
import { WebView } from 'react-native-webview';
import { useTheme } from '../context/ThemeContext';
import { getEditorHtml } from '../assets/editorHtml';
// @ts-ignore
import { version as APP_VERSION } from '@root/package.json';

const USER_AGENT = `GloomyConsole/${APP_VERSION} (${Platform.OS}; ${Platform.Version})`;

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
        // 기본 설정
        javaScriptEnabled={true}
        domStorageEnabled={true}
        originWhitelist={['*']}
        style={styles.webview}
        scrollEnabled={true}
        nestedScrollEnabled={true}
        androidLayerType="hardware"
        webviewDebuggingEnabled={__DEV__}
        // User Agent 및 추가 정보
        userAgent={USER_AGENT}
        applicationNameForUserAgent={`GloomyConsole/${APP_VERSION}`}
        // 캐시 및 저장소
        cacheEnabled={true}
        incognito={false}
        // 미디어 설정
        allowsInlineMediaPlayback={true}
        mediaPlaybackRequiresUserAction={false}
        // 보안 및 혼합 콘텐츠
        mixedContentMode="compatibility"
        allowUniversalAccessFromFileURLs={true}
        allowFileAccessFromFileURLs={true}
        // 성능
        renderToHardwareTextureAndroid={true}
        setSupportMultipleWindows={false}
        // 접근성
        javaScriptCanOpenWindowsAutomatically={true}
        geolocationEnabled={false}
        // 텍스트 줌 비활성화 (에디터용)
        textZoom={100}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    height: '100%',
  },
  webview: {
    height: '100%',
    backgroundColor: 'transparent',
  },
});

export default CodeEditor;
