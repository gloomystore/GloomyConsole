import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
} from 'react-native';
import Icon from 'react-native-vector-icons/MaterialIcons';
import { useTheme } from '../context/ThemeContext';

const SettingsScreen: React.FC = () => {
  const { theme, colors, setTheme } = useTheme();

  return (
    <ScrollView style={[styles.container, { backgroundColor: colors.background }]}>
      <View style={[styles.section, { backgroundColor: colors.surface }]}>
        <Text style={[styles.sectionTitle, { color: colors.textSecondary }]}>
          Appearance
        </Text>

        <TouchableOpacity
          style={[
            styles.optionRow,
            theme === 'dark' && { backgroundColor: colors.surfaceLight },
          ]}
          onPress={() => setTheme('dark')}
        >
          <View style={styles.optionLeft}>
            <Icon name="dark-mode" size={24} color={colors.accent} />
            <Text style={[styles.optionText, { color: colors.textPrimary }]}>
              Dark Theme
            </Text>
          </View>
          {theme === 'dark' && (
            <Icon name="check" size={24} color={colors.accent} />
          )}
        </TouchableOpacity>

        <View style={[styles.divider, { backgroundColor: colors.border }]} />

        <TouchableOpacity
          style={[
            styles.optionRow,
            theme === 'light' && { backgroundColor: colors.surfaceLight },
          ]}
          onPress={() => setTheme('light')}
        >
          <View style={styles.optionLeft}>
            <Icon name="light-mode" size={24} color={colors.accent} />
            <Text style={[styles.optionText, { color: colors.textPrimary }]}>
              Light Theme
            </Text>
          </View>
          {theme === 'light' && (
            <Icon name="check" size={24} color={colors.accent} />
          )}
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  section: {
    margin: 16,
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
  optionRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 14,
    paddingHorizontal: 16,
  },
  optionLeft: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  optionText: {
    fontSize: 16,
    marginLeft: 12,
  },
  divider: {
    height: 1,
    marginLeft: 52,
  },
});

export default SettingsScreen;
