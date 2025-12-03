import React, { useState, useEffect } from 'react';
import {
  StatusBar,
  StyleSheet,
  View,
  Text,
  TouchableOpacity,
} from 'react-native';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';
import Icon from 'react-native-vector-icons/MaterialIcons';

import { ThemeProvider, useTheme } from './context/ThemeContext';
import DrawerMenu from './components/DrawerMenu';
import EditorScreen from './screens/EditorScreen';
import SettingsScreen from './screens/SettingsScreen';
import LicensesScreen from './screens/LicensesScreen';
import { checkForUpdate } from './utils/versionCheck';

// 초승달 아이콘 컴포넌트
const CrescentMoonIcon: React.FC<{ size?: number; color?: string }> = ({
  size = 20,
  color,
}) => (
  <Text style={{ fontSize: size, color, lineHeight: size * 1.2 }}>☽</Text>
);

type ScreenName = 'Home' | 'Settings' | 'Licenses';

const screenTitles: Record<ScreenName, string> = {
  Home: 'JS Console',
  Settings: 'Settings',
  Licenses: 'Licenses',
};

const MainApp: React.FC = () => {
  const { colors, theme } = useTheme();
  const [currentScreen, setCurrentScreen] = useState<ScreenName>('Home');
  const [menuVisible, setMenuVisible] = useState(false);

  // 앱 시작 시 업데이트 확인
  useEffect(() => {
    checkForUpdate();
  }, []);

  const renderScreen = () => {
    switch (currentScreen) {
      case 'Settings':
        return <SettingsScreen />;
      case 'Licenses':
        return <LicensesScreen />;
      default:
        return <EditorScreen />;
    }
  };

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: colors.background }]}>
      <StatusBar
        barStyle={theme === 'dark' ? 'light-content' : 'dark-content'}
        backgroundColor={colors.surface}
      />

      {/* Header */}
      <View style={[styles.header, { backgroundColor: colors.surface, borderBottomColor: colors.border }]}>
        <View style={styles.headerLeft}>
          <CrescentMoonIcon size={18} color={colors.accent} />
          {currentScreen === 'Home' && (
            <Icon name="code" size={18} color={colors.textPrimary} style={{ marginLeft: 8 }} />
          )}
          {currentScreen !== 'Home' && (
            <Text style={[styles.headerTitle, { color: colors.textPrimary }]}>
              {screenTitles[currentScreen]}
            </Text>
          )}
        </View>

        <TouchableOpacity
          style={styles.menuButton}
          onPress={() => setMenuVisible(true)}
        >
          <Icon name="menu" size={24} color={colors.textPrimary} />
        </TouchableOpacity>
      </View>

      {/* Screen Content */}
      <View style={styles.content}>
        {renderScreen()}
      </View>

      {/* Drawer Menu */}
      <DrawerMenu
        visible={menuVisible}
        onClose={() => setMenuVisible(false)}
        onNavigate={(screen) => setCurrentScreen(screen as ScreenName)}
        currentScreen={currentScreen}
      />
    </SafeAreaView>
  );
};

function App(): React.JSX.Element {
  return (
    <SafeAreaProvider>
      <ThemeProvider>
        <MainApp />
      </ThemeProvider>
    </SafeAreaProvider>
  );
}

export { colors } from './theme/colors';

const styles = StyleSheet.create({
  container: {
    height: '100%',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderBottomWidth: 1,
  },
  headerLeft: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  headerTitle: {
    fontSize: 17,
    fontWeight: '600',
    marginLeft: 10,
  },
  menuButton: {
    padding: 4,
  },
  content: {
    height: '93%',
  },
});

export default App;
