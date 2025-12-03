import React from 'react';
import {
  View,
  Text,
  ScrollView,
  StyleSheet,
  TouchableOpacity,
} from 'react-native';
import Icon from 'react-native-vector-icons/MaterialIcons';
import { useTheme } from '../context/ThemeContext';
import ObjectTree, { SerializedValue } from './ObjectTree';

export interface ConsoleLog {
  type: 'log' | 'error' | 'warn' | 'info';
  message: string;
  timestamp: number;
  data?: SerializedValue[];
}

interface ConsoleOutputProps {
  logs: ConsoleLog[];
  onClear: () => void;
}

const ConsoleOutput: React.FC<ConsoleOutputProps> = ({ logs, onClear }) => {
  const { colors } = useTheme();

  const getLogColor = (type: string) => {
    switch (type) {
      case 'error':
        return '#ff6b6b';
      case 'warn':
        return '#ffc078';
      case 'info':
        return '#74c0fc';
      default:
        return colors.textPrimary;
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
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      <View style={[styles.header, { backgroundColor: colors.surface, borderBottomColor: colors.border }]}>
        <Text style={[styles.headerText, { color: colors.textPrimary }]}>
          Console Output ({logs.length})
        </Text>
        <TouchableOpacity onPress={onClear} style={styles.clearButton}>
          <Icon name="delete" size={20} color={colors.textSecondary} />
        </TouchableOpacity>
      </View>

      <ScrollView
        style={styles.logsContainer}
        contentContainerStyle={styles.logsContentContainer}
        nestedScrollEnabled={true}>
        {logs.length === 0 ? (
          <Text style={[styles.emptyText, { color: colors.textSecondary }]}>
            No console output yet...
          </Text>
        ) : (
          logs.map((log, index) => (
            <View
              key={`${log.timestamp}-${index}`}
              style={[styles.logItem, { backgroundColor: colors.surfaceLight }]}>
              <Icon
                name={getLogIcon(log.type)}
                size={16}
                color={getLogColor(log.type)}
                style={styles.logIcon}
              />
              <View style={styles.logContent}>
                {log.data && log.data.length > 0 ? (
                  log.data.map((item, i) => (
                    <ObjectTree key={i} data={item} />
                  ))
                ) : (
                  <Text
                    style={[styles.logText, { color: getLogColor(log.type) }]}
                    numberOfLines={0}>
                    {log.message}
                  </Text>
                )}
              </View>
            </View>
          ))
        )}
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    height: '100%',
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 12,
    borderBottomWidth: 1,
  },
  headerText: {
    fontSize: 16,
    fontWeight: '600',
  },
  clearButton: {
    padding: 4,
  },
  logsContainer: {
    height: '80%',
  },
  logsContentContainer: {
    padding: 8,
  },
  emptyText: {
    textAlign: 'center',
    marginTop: 20,
    fontStyle: 'italic',
  },
  logItem: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    paddingVertical: 8,
    paddingHorizontal: 8,
    marginBottom: 4,
    borderRadius: 4,
    minHeight: 40,
  },
  logIcon: {
    marginRight: 8,
    marginTop: 2,
  },
  logContent: {
    width: '90%',
  },
  logText: {
    fontSize: 13,
    fontFamily: 'monospace',
    lineHeight: 18,
  },
});

export default ConsoleOutput;
