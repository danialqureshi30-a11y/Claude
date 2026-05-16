import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { colors } from '../theme/colors';

export default function MacroRing({ label, value, unit, color, percentage }) {
  const size = 80;
  const strokeWidth = 6;
  const radius = (size - strokeWidth) / 2;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference - (percentage / 100) * circumference;

  return (
    <View style={styles.container}>
      <View style={[styles.ring, { width: size, height: size }]}>
        <View style={[styles.track, {
          width: size,
          height: size,
          borderRadius: size / 2,
          borderWidth: strokeWidth,
          borderColor: colors.border,
        }]} />
        <View style={[styles.progress, {
          width: size,
          height: size,
          borderRadius: size / 2,
          borderWidth: strokeWidth,
          borderColor: color,
          borderTopColor: 'transparent',
          borderLeftColor: percentage > 75 ? color : 'transparent',
          transform: [{ rotate: `${(percentage / 100) * 360 - 90}deg` }],
        }]} />
        <View style={styles.center}>
          <Text style={[styles.value, { color }]}>{value}</Text>
          <Text style={styles.unit}>{unit}</Text>
        </View>
      </View>
      <Text style={styles.label}>{label}</Text>
      <Text style={styles.percentage}>{percentage}%</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    flex: 1,
  },
  ring: {
    position: 'relative',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 6,
  },
  track: {
    position: 'absolute',
  },
  progress: {
    position: 'absolute',
  },
  center: {
    alignItems: 'center',
  },
  value: {
    fontSize: 14,
    fontWeight: '700',
  },
  unit: {
    fontSize: 9,
    color: colors.textMuted,
    marginTop: -1,
  },
  label: {
    fontSize: 12,
    color: colors.textSecondary,
    fontWeight: '500',
  },
  percentage: {
    fontSize: 10,
    color: colors.textMuted,
    marginTop: 2,
  },
});
