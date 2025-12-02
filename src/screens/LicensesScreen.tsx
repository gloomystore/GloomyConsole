import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  Linking,
  TouchableOpacity,
} from 'react-native';
import Icon from 'react-native-vector-icons/MaterialIcons';
import { useTheme } from '../context/ThemeContext';

interface LicenseItem {
  name: string;
  version?: string;
  license: string;
  url?: string;
}

const licenses: LicenseItem[] = [
  {
    name: 'React Native',
    version: '0.82.1',
    license: 'MIT',
    url: 'https://github.com/facebook/react-native',
  },
  {
    name: 'CodeMirror',
    version: '6.x',
    license: 'MIT',
    url: 'https://codemirror.net/',
  },
  {
    name: 'React Navigation',
    version: '7.x',
    license: 'MIT',
    url: 'https://reactnavigation.org/',
  },
  {
    name: 'React Native WebView',
    version: '13.x',
    license: 'MIT',
    url: 'https://github.com/react-native-webview/react-native-webview',
  },
  {
    name: 'React Native Vector Icons',
    version: '10.x',
    license: 'MIT',
    url: 'https://github.com/oblador/react-native-vector-icons',
  },
  {
    name: 'Async Storage',
    version: '2.x',
    license: 'MIT',
    url: 'https://github.com/react-native-async-storage/async-storage',
  },
];

const LicensesScreen: React.FC = () => {
  const { colors } = useTheme();

  const openUrl = (url: string) => {
    Linking.openURL(url).catch(err => console.error('Failed to open URL:', err));
  };

  return (
    <ScrollView style={[styles.container, { backgroundColor: colors.background }]}>
      <View style={[styles.appInfo, { backgroundColor: colors.surface }]}>
        <Text style={[styles.appName, { color: colors.textPrimary }]}>
          Gloomy Console
        </Text>
        <Text style={[styles.appVersion, { color: colors.textSecondary }]}>
          Version 1.0.0
        </Text>
        <Text style={[styles.appDescription, { color: colors.textSecondary }]}>
          A simple JavaScript console for mobile devices.
        </Text>
      </View>

      <View style={[styles.section, { backgroundColor: colors.surface }]}>
        <Text style={[styles.sectionTitle, { color: colors.textSecondary }]}>
          Open Source Licenses
        </Text>

        {licenses.map((item, index) => (
          <React.Fragment key={item.name}>
            {index > 0 && (
              <View style={[styles.divider, { backgroundColor: colors.border }]} />
            )}
            <TouchableOpacity
              style={styles.licenseRow}
              onPress={() => item.url && openUrl(item.url)}
              disabled={!item.url}
            >
              <View style={styles.licenseInfo}>
                <Text style={[styles.licenseName, { color: colors.textPrimary }]}>
                  {item.name}
                </Text>
                <Text style={[styles.licenseDetails, { color: colors.textSecondary }]}>
                  {item.version && `v${item.version} • `}{item.license} License
                </Text>
              </View>
              {item.url && (
                <Icon name="open-in-new" size={18} color={colors.textSecondary} />
              )}
            </TouchableOpacity>
          </React.Fragment>
        ))}
      </View>

      <Text style={[styles.footer, { color: colors.textSecondary }]}>
        Made with ☽ in dark mode
      </Text>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  appInfo: {
    margin: 16,
    padding: 20,
    borderRadius: 12,
    alignItems: 'center',
  },
  appName: {
    fontSize: 22,
    fontWeight: '700',
  },
  appVersion: {
    fontSize: 14,
    marginTop: 4,
  },
  appDescription: {
    fontSize: 14,
    marginTop: 12,
    textAlign: 'center',
  },
  section: {
    margin: 16,
    marginTop: 0,
    borderRadius: 12,
    overflow: 'hidden',
  },
  sectionTitle: {
    fontSize: 13,
    fontWeight: '600',
    textTransform: 'uppercase',
    letterSpacing: 0.5,
    paddingHorizontal: 16,
    paddingTop: 16,
    paddingBottom: 8,
  },
  licenseRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 12,
    paddingHorizontal: 16,
  },
  licenseInfo: {
    flex: 1,
  },
  licenseName: {
    fontSize: 16,
    fontWeight: '500',
  },
  licenseDetails: {
    fontSize: 13,
    marginTop: 2,
  },
  divider: {
    height: 1,
    marginLeft: 16,
  },
  footer: {
    textAlign: 'center',
    fontSize: 13,
    paddingVertical: 24,
  },
});

export default LicensesScreen;
