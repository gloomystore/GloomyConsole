import React, { useState, useRef, useEffect } from 'react';
import {
  View,
  StyleSheet,
  TouchableOpacity,
  Text,
  Alert,
} from 'react-native';
import Icon from 'react-native-vector-icons/MaterialIcons';
import CodeEditor from '../components/CodeEditor';
import ConsoleOutput, { ConsoleLog } from '../components/ConsoleOutput';
import { WebView } from 'react-native-webview';
import { useCodeHistory } from '../hooks/useCodeHistory';
import StorageService from '../services/StorageService';
import { useTheme } from '../context/ThemeContext';
import { getDirectExecutionHtml } from '../assets/executionHtml';

const INITIAL_CODE = `// Write your JavaScript code here
console.log("Hello, World!");`;

const EditorScreen: React.FC = () => {
  const { colors } = useTheme();
  const [initialCode, setInitialCode] = useState(INITIAL_CODE);
  const { code, updateCode, undo, redo, canUndo, canRedo } = useCodeHistory(initialCode);
  const [logs, setLogs] = useState<ConsoleLog[]>([]);
  const [isRunning, setIsRunning] = useState(false);
  const executionWebViewRef = useRef<WebView>(null);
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
    executionWebViewRef.current?.injectJavaScript(`
      document.open();
      document.write('<html><body></body></html>');
      document.close();
    `);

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

    const executionHTML = getDirectExecutionHtml(code);

    executionWebViewRef.current?.injectJavaScript(`
      document.open();
      document.write(${JSON.stringify(executionHTML)});
      document.close();
    `);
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
        },
      ]);
    } catch (error) {
      console.error('Error parsing execution message:', error);
    }
  };

  const handleClearLogs = () => {
    setLogs([]);
  };

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      <View style={[styles.editorSection, { borderBottomColor: colors.border }]}>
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

      <View style={styles.consoleSection}>
        <ConsoleOutput logs={logs} onClear={handleClearLogs} />
      </View>

      <WebView
        ref={executionWebViewRef}
        source={{ html: '<html><body></body></html>' }}
        onMessage={handleExecutionMessage}
        javaScriptEnabled={true}
        style={{ height: 0, width: 0 }}
        webviewDebuggingEnabled={__DEV__}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  editorSection: {
    flex: 3,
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
    flex: 1,
    minHeight: 150,
  },
});

export default EditorScreen;
