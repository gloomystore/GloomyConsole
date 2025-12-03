import React, { useState } from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import Icon from 'react-native-vector-icons/MaterialIcons';
import { useTheme } from '../context/ThemeContext';

export interface SerializedValue {
  type: string;
  value: string;
  key?: string;
  children?: SerializedValue[];
  length?: number;
}

interface ObjectTreeProps {
  data: SerializedValue;
  depth?: number;
  isLast?: boolean;
}

const ObjectTree: React.FC<ObjectTreeProps> = ({ data, depth = 0, isLast = true }) => {
  const { colors } = useTheme();
  const [expanded, setExpanded] = useState(false);
  const hasChildren = data.children && data.children.length > 0;
  const indent = depth * 16;

  const getValueColor = (type: string) => {
    switch (type) {
      case 'string':
        return '#98c379'; // green
      case 'number':
      case 'bigint':
        return '#d19a66'; // orange
      case 'boolean':
        return '#56b6c2'; // cyan
      case 'null':
      case 'undefined':
        return '#7f848e'; // gray
      case 'function':
        return '#61afef'; // blue
      case 'symbol':
        return '#c678dd'; // purple
      case 'date':
      case 'regexp':
        return '#e06c75'; // red
      case 'array':
      case 'object':
      case 'map':
      case 'set':
        return '#e5c07b'; // yellow
      case 'error':
        return '#e06c75'; // red
      default:
        return colors.textPrimary;
    }
  };

  const formatValue = (data: SerializedValue): string => {
    if (data.type === 'string' && !hasChildren) {
      return `"${data.value}"`;
    }
    return data.value;
  };

  const renderPreview = () => {
    if (!hasChildren || expanded) return null;

    // 축소 상태에서 미리보기 표시
    if (data.type === 'array' && data.children) {
      const preview = data.children.slice(0, 3).map(c => c.value).join(', ');
      const more = data.children.length > 3 ? ', ...' : '';
      return (
        <Text style={[styles.preview, { color: colors.textSecondary }]}>
          [{preview}{more}]
        </Text>
      );
    }

    if (data.type === 'object' && data.children) {
      const preview = data.children.slice(0, 2).map(c => `${c.key}: ${c.value}`).join(', ');
      const more = data.children.length > 2 ? ', ...' : '';
      return (
        <Text style={[styles.preview, { color: colors.textSecondary }]}>
          {'{' + preview + more + '}'}
        </Text>
      );
    }

    return null;
  };

  return (
    <View style={[styles.container, { marginLeft: indent }]}>
      <TouchableOpacity
        style={styles.row}
        onPress={() => hasChildren && setExpanded(!expanded)}
        disabled={!hasChildren}
        activeOpacity={0.7}
      >
        {hasChildren ? (
          <Icon
            name={expanded ? 'expand-more' : 'chevron-right'}
            size={16}
            color={colors.textSecondary}
            style={styles.arrow}
          />
        ) : (
          <View style={styles.arrowPlaceholder} />
        )}

        {data.key !== undefined && (
          <Text style={[styles.key, { color: '#e06c75' }]}>
            {data.key}
            <Text style={{ color: colors.textSecondary }}>: </Text>
          </Text>
        )}

        <Text style={[styles.value, { color: getValueColor(data.type) }]}>
          {formatValue(data)}
        </Text>

        {renderPreview()}
      </TouchableOpacity>

      {expanded && hasChildren && (
        <View style={styles.children}>
          {data.children!.map((child, index) => (
            <ObjectTree
              key={child.key ?? index}
              data={child}
              depth={depth + 1}
              isLast={index === data.children!.length - 1}
            />
          ))}
        </View>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    marginVertical: 1,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    paddingVertical: 2,
  },
  arrow: {
    marginRight: 2,
    marginTop: 1,
  },
  arrowPlaceholder: {
    width: 18,
  },
  key: {
    fontFamily: 'monospace',
    fontSize: 13,
  },
  value: {
    fontFamily: 'monospace',
    fontSize: 13,
    flexShrink: 1,
  },
  preview: {
    fontFamily: 'monospace',
    fontSize: 13,
    marginLeft: 4,
    flexShrink: 1,
  },
  children: {
    marginLeft: 0,
  },
});

export default ObjectTree;
