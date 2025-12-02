#!/bin/bash

echo "🚀 JS Console Mobile 프로젝트 설정 시작..."

# 1. 디렉토리 구조 생성
echo "📁 디렉토리 구조 생성 중..."
mkdir -p src/components
mkdir -p src/services
mkdir -p src/utils
mkdir -p src/screens
mkdir -p src/types

# 2. 필수 패키지 설치
echo "📦 패키지 설치 중..."
npm install react-native-webview \
  @react-native-async-storage/async-storage \
  @react-native-vector-icons/material-icons \
  @react-navigation/native \
  @react-navigation/bottom-tabs \
  react-native-screens \
  react-native-safe-area-context

npm install --save-dev @types/react @types/react-native

# 3. TypeScript 타입 정의 생성
echo "📝 types/index.ts 생성 중..."
cat > src/types/index.ts << 'EOF'
export interface ConsoleLog {
  type: 'log' | 'error' | 'warn' | 'info';
  message: string;
  timestamp: number;
}

export interface CodeSnippet {
  id: string;
  title: string;
  code: string;
  createdAt: number;
  updatedAt: number;
}

export interface LibraryInfo {
  name: string;
  url: string;
  version: string;
  enabled: boolean;
}

export interface AppSettings {
  theme: 'light' | 'dark';
  fontSize: number;
  enableBabel: boolean;
  autoSave: boolean;
}
EOF

# 4. ConsoleOutput.tsx 생성
echo "📝 components/ConsoleOutput.tsx 생성 중..."
cat > src/components/ConsoleOutput.tsx << 'EOF'
import React from 'react';
import {
  View,
  Text,
  ScrollView,
  StyleSheet,
  TouchableOpacity,
} from 'react-native';
import Icon from 'react-native-vector-icons/MaterialIcons';
import { ConsoleLog } from '../types';

interface ConsoleOutputProps {
  logs: ConsoleLog[];
  onClear: () => void;
}

const ConsoleOutput: React.FC<ConsoleOutputProps> = ({ logs, onClear }) => {
  const getLogColor = (type: string) => {
    switch (type) {
      case 'error':
        return '#ff4444';
      case 'warn':
        return '#ffaa00';
      case 'info':
        return '#4444ff';
      default:
        return '#333333';
    }
  };

  const getLogIcon = (type: string) => {
    switch (type) {
      case 'error':
        return 'error';
      case 'warn':
        return 'warning';
      case 'info':
        return 'info';
      default:
        return 'chevron-right';
    }
  };

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerText}>Console Output</Text>
        <TouchableOpacity onPress={onClear} style={styles.clearButton}>
          <Icon name="delete" size={20} color="#666" />
        </TouchableOpacity>
      </View>
      
      <ScrollView style={styles.logsContainer}>
        {logs.length === 0 ? (
          <Text style={styles.emptyText}>No console output yet...</Text>
        ) : (
          logs.map((log, index) => (
            <View key={index} style={styles.logItem}>
              <Icon
                name={getLogIcon(log.type)}
                size={16}
                color={getLogColor(log.type)}
                style={styles.logIcon}
              />
              <Text style={[styles.logText, { color: getLogColor(log.type) }]}>
                {log.message}
              </Text>
            </View>
          ))
        )}
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 12,
    backgroundColor: '#ffffff',
    borderBottomWidth: 1,
    borderBottomColor: '#e0e0e0',
  },
  headerText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#333',
  },
  clearButton: {
    padding: 4,
  },
  logsContainer: {
    flex: 1,
    padding: 8,
  },
  emptyText: {
    textAlign: 'center',
    color: '#999',
    marginTop: 20,
    fontStyle: 'italic',
  },
  logItem: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    paddingVertical: 6,
    paddingHorizontal: 8,
    backgroundColor: '#ffffff',
    marginBottom: 4,
    borderRadius: 4,
  },
  logIcon: {
    marginRight: 8,
    marginTop: 2,
  },
  logText: {
    flex: 1,
    fontSize: 13,
    fontFamily: 'monospace',
  },
});

export default ConsoleOutput;
EOF

# 5. CodeEditor.tsx 생성
echo "📝 components/CodeEditor.tsx 생성 중..."
cat > src/components/CodeEditor.tsx << 'EOF'
import React, { useRef } from 'react';
import { View, StyleSheet } from 'react-native';
import { WebView } from 'react-native-webview';

interface CodeEditorProps {
  initialCode?: string;
  onCodeChange?: (code: string) => void;
  theme?: 'light' | 'dark';
}

const CodeEditor: React.FC<CodeEditorProps> = ({
  initialCode = '',
  onCodeChange,
  theme = 'light',
}) => {
  const webViewRef = useRef<WebView>(null);

  const editorHTML = `
<!DOCTYPE html>
<html>
<head>
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <style>
    body { margin: 0; padding: 0; overflow: hidden; }
    #container { width: 100vw; height: 100vh; }
  </style>
</head>
<body>
  <div id="container"></div>
  
  <script src="https://cdn.jsdelivr.net/npm/monaco-editor@0.45.0/min/vs/loader.js"></script>
  <script>
    require.config({ 
      paths: { 
        'vs': 'https://cdn.jsdelivr.net/npm/monaco-editor@0.45.0/min/vs' 
      } 
    });
    
    require(['vs/editor/editor.main'], function() {
      const editor = monaco.editor.create(document.getElementById('container'), {
        value: ${JSON.stringify(initialCode)},
        language: 'javascript',
        theme: '${theme === 'dark' ? 'vs-dark' : 'vs-light'}',
        automaticLayout: true,
        minimap: { enabled: false },
        fontSize: 14,
        lineNumbers: 'on',
        roundedSelection: false,
        scrollBeyondLastLine: false,
        readOnly: false,
      });
      
      editor.onDidChangeModelContent(() => {
        window.ReactNativeWebView.postMessage(JSON.stringify({
          type: 'codeChange',
          code: editor.getValue()
        }));
      });
      
      window.getCode = () => editor.getValue();
      window.setCode = (code) => editor.setValue(code);
    });
  </script>
</body>
</html>
  `;

  const handleMessage = (event: any) => {
    try {
      const data = JSON.parse(event.nativeEvent.data);
      if (data.type === 'codeChange' && onCodeChange) {
        onCodeChange(data.code);
      }
    } catch (error) {
      console.error('Error parsing message:', error);
    }
  };

  return (
    <View style={styles.container}>
      <WebView
        ref={webViewRef}
        source={{ html: editorHTML }}
        onMessage={handleMessage}
        javaScriptEnabled={true}
        domStorageEnabled={true}
        style={styles.webview}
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
  },
});

export default CodeEditor;
EOF

# 6. EditorScreen.tsx 생성
echo "📝 screens/EditorScreen.tsx 생성 중..."
cat > src/screens/EditorScreen.tsx << 'EOF'
import React, { useState, useRef } from 'react';
import {
  View,
  StyleSheet,
  TouchableOpacity,
  Text,
  Dimensions,
} from 'react-native';
import Icon from 'react-native-vector-icons/MaterialIcons';
import { WebView } from 'react-native-webview';
import CodeEditor from '../components/CodeEditor';
import ConsoleOutput from '../components/ConsoleOutput';
import { ConsoleLog } from '../types';

const { height } = Dimensions.get('window');

const EditorScreen: React.FC = () => {
  const [code, setCode] = useState('// Write your JavaScript code here\nconsole.log("Hello, World!");');
  const [logs, setLogs] = useState<ConsoleLog[]>([]);
  const [isRunning, setIsRunning] = useState(false);
  const executionWebViewRef = useRef<WebView>(null);

  const handleRun = () => {
    setIsRunning(true);
    setLogs([]);

    const executionHTML = `
<!DOCTYPE html>
<html>
<head>
  <script src="https://unpkg.com/@babel/standalone/babel.min.js"></script>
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
          message: args.map(a => String(a)).join(' ')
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
    <View style={styles.container}>
      <View style={styles.editorSection}>
        <CodeEditor
          initialCode={code}
          onCodeChange={setCode}
          theme="light"
        />
      </View>

      <View style={styles.actionBar}>
        <TouchableOpacity
          style={[styles.runButton, isRunning && styles.runButtonDisabled]}
          onPress={handleRun}
          disabled={isRunning}>
          <Icon name="play-arrow" size={24} color="#fff" />
          <Text style={styles.runButtonText}>
            {isRunning ? 'Running...' : 'Run Code'}
          </Text>
        </TouchableOpacity>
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
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f0f0f0',
  },
  editorSection: {
    height: height * 0.5,
    borderBottomWidth: 1,
    borderBottomColor: '#ccc',
  },
  actionBar: {
    padding: 12,
    backgroundColor: '#ffffff',
    borderBottomWidth: 1,
    borderBottomColor: '#e0e0e0',
  },
  runButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#007AFF',
    paddingVertical: 12,
    paddingHorizontal: 24,
    borderRadius: 8,
  },
  runButtonDisabled: {
    backgroundColor: '#ccc',
  },
  runButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
    marginLeft: 8,
  },
  consoleSection: {
    flex: 1,
  },
});

export default EditorScreen;
EOF

# 7. SnippetsScreen.tsx 생성 (기본 구조)
echo "📝 screens/SnippetsScreen.tsx 생성 중..."
cat > src/screens/SnippetsScreen.tsx << 'EOF'
import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

const SnippetsScreen: React.FC = () => {
  return (
    <View style={styles.container}>
      <Text style={styles.text}>Snippets Screen - Coming Soon</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#f5f5f5',
  },
  text: {
    fontSize: 18,
    color: '#666',
  },
});

export default SnippetsScreen;
EOF

# 8. App.tsx 생성
echo "📝 App.tsx 생성 중..."
cat > src/App.tsx << 'EOF'
import React from 'react';
import {
  SafeAreaView,
  StatusBar,
  StyleSheet,
  useColorScheme,
} from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import Icon from 'react-native-vector-icons/MaterialIcons';

import EditorScreen from './screens/EditorScreen';
import SnippetsScreen from './screens/SnippetsScreen';

const Tab = createBottomTabNavigator();

function App(): React.JSX.Element {
  const isDarkMode = useColorScheme() === 'dark';

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle={isDarkMode ? 'light-content' : 'dark-content'} />
      <NavigationContainer>
        <Tab.Navigator
          screenOptions={({ route }) => ({
            tabBarIcon: ({ focused, color, size }) => {
              let iconName = 'code';
              if (route.name === 'Editor') iconName = 'code';
              if (route.name === 'Snippets') iconName = 'folder';
              return <Icon name={iconName} size={size} color={color} />;
            },
            tabBarActiveTintColor: '#007AFF',
            tabBarInactiveTintColor: 'gray',
          })}>
          <Tab.Screen name="Editor" component={EditorScreen} />
          <Tab.Screen name="Snippets" component={SnippetsScreen} />
        </Tab.Navigator>
      </NavigationContainer>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
});

export default App;
EOF

# 9. 루트 index.js 수정
echo "📝 index.js 수정 중..."
cat > index.js << 'EOF'
import {AppRegistry} from 'react-native';
import App from './src/App';
import {name as appName} from './app.json';

AppRegistry.registerComponent(appName, () => App);
EOF

# 10. Android build.gradle에 Material Icons 폰트 추가
echo "📝 Android 설정 수정 중..."
if [ -f "android/app/build.gradle" ]; then
  # Material Icons 폰트 설정이 없으면 추가
  if ! grep -q "@react-native-vector-icons/material-icons" android/app/build.gradle; then
    # apply plugin 줄 다음에 추가
    sed -i '' '/apply plugin: "com.facebook.react"/a\
apply from: file("../../node_modules/@react-native-vector-icons/material-icons/fonts.gradle")
' android/app/build.gradle
    echo "✅ Android build.gradle에 Material Icons 설정 추가됨"
  fi
fi

# 11. 플레이스홀더 파일들 생성
echo "📝 플레이스홀더 파일 생성 중..."

cat > src/components/LibrarySelector.tsx << 'EOF'
import React from 'react';
import { View, Text } from 'react-native';

const LibrarySelector: React.FC = () => {
  return (
    <View>
      <Text>Library Selector - Coming Soon</Text>
    </View>
  );
};

export default LibrarySelector;
EOF

cat > src/components/SettingsModal.tsx << 'EOF'
import React from 'react';
import { View, Text } from 'react-native';

const SettingsModal: React.FC = () => {
  return (
    <View>
      <Text>Settings Modal - Coming Soon</Text>
    </View>
  );
};

export default SettingsModal;
EOF

cat > src/services/BabelService.ts << 'EOF'
// Babel 트랜스파일 서비스
export class BabelService {
  // TODO: Implement Babel transpilation logic
}
EOF

cat > src/services/StorageService.ts << 'EOF'
// AsyncStorage 기반 로컬 저장 서비스
export class StorageService {
  // TODO: Implement storage logic
}
EOF

cat > src/services/LibraryManager.ts << 'EOF'
// CDN 라이브러리 관리 서비스
export class LibraryManager {
  // TODO: Implement library management logic
}
EOF

cat > src/utils/codeTemplates.ts << 'EOF'
// 코드 템플릿 정의
export const codeTemplates = {
  helloWorld: '// Hello World\nconsole.log("Hello, World!");',
  // TODO: Add more templates
};
EOF

cat > src/utils/consoleInterceptor.ts << 'EOF'
// Console 인터셉터 유틸리티
export const createConsoleInterceptor = () => {
  // TODO: Implement console interceptor
};
EOF

echo ""
echo "✅ 모든 파일이 생성되었습니다!"
echo ""
echo "🎯 다음 단계:"
echo "1. npm start -- --reset-cache"
echo "2. npm run android (새 터미널에서)"
echo ""
echo "📁 생성된 구조:"
tree -L 3 src/ 2>/dev/null || find src -type f
