import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { colors } from '../theme/colors';

const BADGE_CONFIG = {
  isVegan: { label: 'Vegan', color: '#4ADE80', bg: '#14532D' },
  isVegetarian: { label: 'Vegetarian', color: '#86EFAC', bg: '#166534' },
  isGlutenFree: { label: 'Gluten-Free', color: '#FCD34D', bg: '#78350F' },
  isDairyFree: { label: 'Dairy-Free', color: '#93C5FD', bg: '#1E3A5F' },
};

export default function DietaryBadges({ flags }) {
  if (!flags) return null;

  const activeBadges = Object.entries(flags)
    .filter(([, value]) => value === true)
    .map(([key]) => BADGE_CONFIG[key])
    .filter(Boolean);

  if (activeBadges.length === 0) return null;

  return (
    <View style={styles.container}>
      {activeBadges.map((badge) => (
        <View key={badge.label} style={[styles.badge, { backgroundColor: badge.bg }]}>
          <Text style={[styles.text, { color: badge.color }]}>{badge.label}</Text>
        </View>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 6,
    marginTop: 8,
  },
  badge: {
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 12,
  },
  text: {
    fontSize: 11,
    fontWeight: '600',
  },
});
