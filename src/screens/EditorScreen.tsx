import React, { useState, useRef, useEffect } from 'react';
import {
  View,
  StyleSheet,
  TouchableOpacity,
  Text,
  Alert,
  ScrollView,
  useWindowDimensions,
  Platform,
} from 'react-native';
import Icon from 'react-native-vector-icons/MaterialIcons';
import CodeEditor from '../components/CodeEditor';
import ConsoleOutput, { ConsoleLog } from '../components/ConsoleOutput';
import { WebView } from 'react-native-webview';
import { useCodeHistory } from '../hooks/useCodeHistory';
import StorageService from '../services/StorageService';
import { useTheme } from '../context/ThemeContext';
import { getDirectExecutionHtml } from '../assets/executionHtml';
// @ts-ignore
import { version as APP_VERSION } from '@root/package.json';

const USER_AGENT = `GloomyConsole/${APP_VERSION} (${Platform.OS}; ${Platform.Version})`;

const INITIAL_CODE = `// Write your JavaScript code here
console.log("Hello, World!");`;

const EditorScreen: React.FC = () => {
  const { colors } = useTheme();
  const [initialCode, setInitialCode] = useState(INITIAL_CODE);
  const { code, updateCode, undo, redo, canUndo, canRedo } = useCodeHistory(initialCode);
  const [logs, setLogs] = useState<ConsoleLog[]>([]);
  const [isRunning, setIsRunning] = useState(false);
  const [webViewKey, setWebViewKey] = useState(0);
  const autoSaveTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    loadAutoSave();
  }, []);

  useEffect(() => {
    autoSaveTimerRef.current = setInterval(() => {
      handleAutoSave();
    }, 30000);

    return () => {
      if (autoSaveTimerRef.current) {
        clearInterval(autoSaveTimerRef.current);
      }
    };
  }, [code]);

  const loadAutoSave = async () => {
    const savedCode = await StorageService.loadAutoSave();
    if (savedCode) {
      setInitialCode(savedCode);
      updateCode(savedCode);
    }
  };

  const handleAutoSave = async () => {
    await StorageService.saveAutoSave(code);
    console.log('Auto-saved at', new Date().toLocaleTimeString());
  };

  const handleManualSave = () => {
    Alert.prompt(
      'Save Snippet',
      'Enter a title for this snippet:',
      [
        {
          text: 'Cancel',
          style: 'cancel',
        },
        {
          text: 'Save',
          onPress: async (title: string | undefined) => {
            if (title && title.trim()) {
              try {
                await StorageService.saveSnippet(title.trim(), code);
                Alert.alert('Success', 'Snippet saved successfully!');
              } catch (error) {
                Alert.alert('Error', 'Failed to save snippet');
              }
            }
          },
        },
      ],
      'plain-text',
      '',
      'default',
    );
  };

  const handleCodeChange = (newCode: string) => {
    updateCode(newCode);
  };

  const handleUndo = () => {
    if (canUndo) {
      undo();
    }
  };

  const handleRedo = () => {
    if (canRedo) {
      redo();
    }
  };

  const stopExecution = () => {
    // WebView를 제거하여 실행 중지
    setWebViewKey(0);
    setIsRunning(false);
    setLogs(prev => [
      ...prev,
      {
        type: 'warn',
        message: '⚠️ Execution stopped',
        timestamp: Date.now(),
      },
    ]);
  };

  const handleRun = () => {
    setIsRunning(true);
    setLogs([]);
    // WebView를 새로 생성하여 이전 상태 완전 초기화
    setWebViewKey(prev => prev + 1);
  };

  const handleExecutionMessage = (event: any) => {
    try {
      const data = JSON.parse(event.nativeEvent.data);

      if (data.type === 'complete') {
        setIsRunning(false);
        return;
      }

      setLogs((prev) => [
        ...prev,
        {
          type: data.type,
          message: data.message,
          timestamp: Date.now(),
          data: data.data,
        },
      ]);
    } catch (error) {
      console.error('Error parsing execution message:', error);
    }
  };

  const handleClearLogs = () => {
    setLogs([]);
  };

  const { height, width } = useWindowDimensions();
  const isLandscape = width > height;

  // vh 단위처럼 사용 (header 높이 약 50px 제외)
  const availableHeight = height - 50;
  const editorHeight = isLandscape ? 250 : availableHeight * 0.45;
  const consoleHeight = isLandscape ? 300 : availableHeight * 0.40;

  const content = (
    <View style={styles.contentWrapper}>
      <View style={[
        styles.editorSection,
        { borderBottomColor: colors.border, height: editorHeight }
      ]}>
        <CodeEditor
          initialCode={initialCode}
          onCodeChange={handleCodeChange}
        />
      </View>

      <View style={[styles.actionBar, { backgroundColor: colors.surface, borderBottomColor: colors.border }]}>
        <View style={styles.leftActions}>
          <TouchableOpacity
            style={[styles.iconButton, { backgroundColor: colors.surfaceLight }, !canUndo && styles.iconButtonDisabled]}
            onPress={handleUndo}
            disabled={!canUndo}>
            <Icon name="undo" size={24} color={canUndo ? colors.accent : colors.textSecondary} />
          </TouchableOpacity>

          <TouchableOpacity
            style={[styles.iconButton, { backgroundColor: colors.surfaceLight }, !canRedo && styles.iconButtonDisabled]}
            onPress={handleRedo}
            disabled={!canRedo}>
            <Icon name="redo" size={24} color={canRedo ? colors.accent : colors.textSecondary} />
          </TouchableOpacity>

          <TouchableOpacity
            style={[styles.iconButton, { backgroundColor: colors.surfaceLight }]}
            onPress={handleManualSave}>
            <Icon name="save" size={24} color={colors.accent} />
          </TouchableOpacity>
        </View>

        {isRunning ? (
          <TouchableOpacity
            style={styles.stopButton}
            onPress={stopExecution}>
            <Icon name="stop" size={24} color="#ffffff" />
            <Text style={styles.runButtonText}>Stop</Text>
          </TouchableOpacity>
        ) : (
          <TouchableOpacity
            style={[styles.runButton, { backgroundColor: colors.accentMuted }]}
            onPress={handleRun}>
            <Icon name="play-arrow" size={24} color="#ffffff" />
            <Text style={styles.runButtonText}>Run Code</Text>
          </TouchableOpacity>
        )}
      </View>

      <View style={[styles.consoleSection, { height: consoleHeight }]}>
        <ConsoleOutput logs={logs} onClear={handleClearLogs} />
      </View>

      {webViewKey > 0 && (
        <WebView
          key={webViewKey}
          source={{ html: getDirectExecutionHtml(code) }}
          onMessage={handleExecutionMessage}
          style={{ height: 0, width: 0 }}
          // 기본 설정
          javaScriptEnabled={true}
          domStorageEnabled={true}
          webviewDebuggingEnabled={__DEV__}
          // User Agent
          userAgent={USER_AGENT}
          applicationNameForUserAgent={`GloomyConsole/${APP_VERSION}`}
          // 캐시 비활성화 (매번 새로 실행)
          cacheEnabled={false}
          incognito={true}
          // 보안 설정
          mixedContentMode="compatibility"
          allowUniversalAccessFromFileURLs={true}
          // 성능
          androidLayerType="hardware"
          renderToHardwareTextureAndroid={true}
        />
      )}
    </View>
  );

  if (isLandscape) {
    return (
      <ScrollView
        style={[styles.container, { backgroundColor: colors.background }]}
        contentContainerStyle={styles.scrollContent}
      >
        {content}
      </ScrollView>
    );
  }
  return (
    <ScrollView
        style={[styles.container, { backgroundColor: colors.background }]}
        contentContainerStyle={styles.scrollContent}
      >
        {content}
      </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    height: '100%',
  },
  contentWrapper: {
    height: '100%',
  },
  scrollContent: {
    minHeight: '100%',
  },
  editorSection: {
    height: 280,
    borderBottomWidth: 1,
  },
  actionBar: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 12,
    borderBottomWidth: 1,
  },
  leftActions: {
    flexDirection: 'row',
    gap: 8,
  },
  iconButton: {
    padding: 8,
    borderRadius: 8,
  },
  iconButtonDisabled: {
    opacity: 0.4,
  },
  runButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 10,
    paddingHorizontal: 20,
    borderRadius: 8,
  },
  stopButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#cc4444',
    paddingVertical: 10,
    paddingHorizontal: 20,
    borderRadius: 8,
  },
  runButtonText: {
    color: '#ffffff',
    fontSize: 16,
    fontWeight: '600',
    marginLeft: 8,
  },
  consoleSection: {
    height: 300,
  },
});

export default EditorScreen;
