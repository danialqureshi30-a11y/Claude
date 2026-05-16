import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { colors } from '../theme/colors';

export default function NutritionRow({ label, value, unit, highlight, indent }) {
  return (
    <View style={[styles.row, indent && styles.indented]}>
      <Text style={[styles.label, highlight && styles.highlight]}>{label}</Text>
      <Text style={[styles.value, highlight && styles.highlight]}>
        {value}
        {unit && <Text style={styles.unit}> {unit}</Text>}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 8,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  indented: {
    paddingLeft: 16,
  },
  label: {
    fontSize: 13,
    color: colors.textSecondary,
  },
  value: {
    fontSize: 13,
    color: colors.text,
    fontWeight: '600',
  },
  highlight: {
    color: colors.text,
    fontWeight: '700',
    fontSize: 14,
  },
  unit: {
    fontSize: 11,
    color: colors.textMuted,
    fontWeight: '400',
  },
});
