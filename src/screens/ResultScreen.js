import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Image,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { colors } from '../theme/colors';
import MacroBar from '../components/MacroBar';
import NutritionRow from '../components/NutritionRow';
import DietaryBadges from '../components/DietaryBadge';
import { getMacroPercentages } from '../services/claudeService';

export default function ResultScreen({ route, navigation }) {
  const { result, imageUri } = route.params;

  if (!result.isFood) {
    return <NotFoodView imageUri={imageUri} result={result} navigation={navigation} />;
  }

  return <FoodResultView imageUri={imageUri} result={result} navigation={navigation} />;
}

function NotFoodView({ imageUri, result, navigation }) {
  return (
    <SafeAreaView style={styles.container} edges={['top', 'bottom']}>
      <View style={styles.header}>
        <TouchableOpacity style={styles.backButton} onPress={() => navigation.goBack()}>
          <Text style={styles.backIcon}>←</Text>
          <Text style={styles.backText}>Camera</Text>
        </TouchableOpacity>
      </View>

      {imageUri && (
        <Image source={{ uri: imageUri }} style={styles.capturedImage} resizeMode="cover" />
      )}

      <View style={styles.notFoodContainer}>
        <View style={styles.notFoodIcon}>
          <Text style={styles.notFoodEmoji}>🚫</Text>
        </View>
        <Text style={styles.notFoodTitle}>Not Food</Text>
        {result.detectedObject && (
          <Text style={styles.notFoodDescription}>
            Detected: {result.detectedObject}
          </Text>
        )}
        <Text style={styles.notFoodHint}>
          Point the camera at a food item to identify it and get nutritional information.
        </Text>
        <TouchableOpacity style={styles.tryAgainButton} onPress={() => navigation.goBack()}>
          <Text style={styles.tryAgainText}>Try Again</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

function FoodResultView({ imageUri, result, navigation }) {
  const percentages = getMacroPercentages(result.macros || {});
  const healthScore = result.healthScore || 0;
  const healthColor = healthScore >= 7 ? colors.success : healthScore >= 5 ? colors.accent : colors.error;

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <ScrollView showsVerticalScrollIndicator={false} bounces={false}>
        {/* Hero image */}
        <View style={styles.heroContainer}>
          {imageUri ? (
            <Image source={{ uri: imageUri }} style={styles.heroImage} resizeMode="cover" />
          ) : (
            <View style={[styles.heroImage, styles.heroPlaceholder]}>
              <Text style={styles.heroEmoji}>🍽️</Text>
            </View>
          )}

          <View style={styles.heroOverlay}>
            <TouchableOpacity style={styles.backButton} onPress={() => navigation.goBack()}>
              <Text style={styles.backIcon}>←</Text>
            </TouchableOpacity>

            <View style={styles.heroInfo}>
              <Text style={styles.foodName} numberOfLines={2}>{result.foodName}</Text>
              <Text style={styles.servingSize}>{result.servingSize}</Text>
              <DietaryBadges flags={result.dietaryFlags} />
            </View>
          </View>
        </View>

        <View style={styles.content}>
          {/* Calories + Health Score */}
          <View style={styles.statsRow}>
            <View style={styles.calorieCard}>
              <Text style={styles.calorieLabel}>Calories</Text>
              <Text style={styles.calorieValue}>{result.calories}</Text>
              <Text style={styles.calorieUnit}>kcal</Text>
            </View>

            <View style={styles.healthCard}>
              <Text style={styles.healthLabel}>Health Score</Text>
              <Text style={[styles.healthValue, { color: healthColor }]}>
                {healthScore}<Text style={styles.healthMax}>/10</Text>
              </Text>
              <View style={styles.healthBarTrack}>
                <View
                  style={[
                    styles.healthBarFill,
                    { width: `${healthScore * 10}%`, backgroundColor: healthColor },
                  ]}
                />
              </View>
            </View>
          </View>

          {/* Description */}
          {result.description && (
            <View style={styles.card}>
              <Text style={styles.cardTitle}>About this food</Text>
              <Text style={styles.description}>{result.description}</Text>
            </View>
          )}

          {/* Macros */}
          <View style={styles.card}>
            <Text style={styles.cardTitle}>Macronutrients</Text>
            <View style={styles.macroSummaryRow}>
              <MacroSummary
                label="Protein"
                value={result.macros?.protein}
                pct={percentages.protein}
                color={colors.protein}
              />
              <MacroSummary
                label="Carbs"
                value={result.macros?.carbohydrates}
                pct={percentages.carbs}
                color={colors.carbs}
              />
              <MacroSummary
                label="Fat"
                value={result.macros?.fat}
                pct={percentages.fat}
                color={colors.fat}
              />
            </View>

            <View style={styles.macroLegend}>
              {[
                { color: colors.protein, pct: percentages.protein, label: 'P' },
                { color: colors.carbs, pct: percentages.carbs, label: 'C' },
                { color: colors.fat, pct: percentages.fat, label: 'F' },
              ].map((item) => (
                <View key={item.label} style={[styles.legendSegment, { flex: item.pct || 1, backgroundColor: item.color }]} />
              ))}
            </View>

            <View style={styles.macroDetails}>
              <MacroBar
                label="Protein"
                value={result.macros?.protein || 0}
                unit="g"
                color={colors.protein}
                maxValue={60}
              />
              <MacroBar
                label="Carbohydrates"
                value={result.macros?.carbohydrates || 0}
                unit="g"
                color={colors.carbs}
                maxValue={300}
              />
              <MacroBar
                label="Fat"
                value={result.macros?.fat || 0}
                unit="g"
                color={colors.fat}
                maxValue={80}
              />
              <MacroBar
                label="Fiber"
                value={result.macros?.fiber || 0}
                unit="g"
                color={colors.fiber}
                maxValue={38}
              />
              <MacroBar
                label="Sugar"
                value={result.macros?.sugar || 0}
                unit="g"
                color={colors.accent}
                maxValue={50}
              />
            </View>
          </View>

          {/* Nutrition Facts */}
          {result.micronutrients && (
            <View style={styles.card}>
              <Text style={styles.cardTitle}>Nutrition Facts</Text>
              <Text style={styles.servingLabel}>Per serving: {result.servingSize}</Text>

              <NutritionRow label="Calories" value={result.calories} unit="kcal" highlight />
              <NutritionRow label="Total Fat" value={result.macros?.fat} unit="g" highlight />
              <NutritionRow label="Total Carbohydrate" value={result.macros?.carbohydrates} unit="g" highlight />
              <NutritionRow label="  Dietary Fiber" value={result.macros?.fiber} unit="g" indent />
              <NutritionRow label="  Sugars" value={result.macros?.sugar} unit="g" indent />
              <NutritionRow label="Protein" value={result.macros?.protein} unit="g" highlight />
              <NutritionRow label="Sodium" value={result.micronutrients?.sodium} unit="mg" />
              <NutritionRow label="Potassium" value={result.micronutrients?.potassium} unit="mg" />
              <NutritionRow label="Calcium" value={result.micronutrients?.calcium} unit="mg" />
              <NutritionRow label="Iron" value={result.micronutrients?.iron} unit="mg" />
              <NutritionRow label="Vitamin C" value={result.micronutrients?.vitaminC} unit="mg" />
              <NutritionRow label="Vitamin A" value={result.micronutrients?.vitaminA} unit="IU" />
            </View>
          )}

          {/* Confidence */}
          {result.confidence && (
            <View style={styles.confidenceRow}>
              <Text style={styles.confidenceLabel}>
                AI Confidence: <Text style={[styles.confidenceValue, { color: result.confidence === 'high' ? colors.success : colors.accent }]}>
                  {result.confidence.charAt(0).toUpperCase() + result.confidence.slice(1)}
                </Text>
              </Text>
              <Text style={styles.disclaimer}>
                Nutritional values are AI estimates. Consult a nutritionist for precise data.
              </Text>
            </View>
          )}

          <TouchableOpacity style={styles.scanAgainButton} onPress={() => navigation.goBack()}>
            <Text style={styles.scanAgainText}>Scan Another Food</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

function MacroSummary({ label, value, pct, color }) {
  return (
    <View style={styles.macroSummaryItem}>
      <Text style={[styles.macroSummaryValue, { color }]}>{value || 0}g</Text>
      <Text style={styles.macroSummaryLabel}>{label}</Text>
      <Text style={[styles.macroSummaryPct, { color }]}>{pct}%</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },

  /* Header */
  header: {
    paddingHorizontal: 16,
    paddingVertical: 12,
  },
  backButton: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    position: 'absolute',
    top: 16,
    left: 16,
    zIndex: 10,
    backgroundColor: 'rgba(0,0,0,0.5)',
    borderRadius: 20,
    paddingHorizontal: 12,
    paddingVertical: 6,
  },
  backIcon: {
    color: '#fff',
    fontSize: 18,
    fontWeight: '600',
  },
  backText: {
    color: '#fff',
    fontSize: 14,
    fontWeight: '500',
  },

  /* Not Food */
  notFoodContainer: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 32,
    marginTop: -60,
  },
  notFoodIcon: {
    width: 100,
    height: 100,
    borderRadius: 50,
    backgroundColor: colors.surfaceElevated,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 20,
    borderWidth: 2,
    borderColor: colors.error,
  },
  notFoodEmoji: {
    fontSize: 48,
  },
  notFoodTitle: {
    fontSize: 32,
    fontWeight: '800',
    color: colors.error,
    marginBottom: 8,
    letterSpacing: -0.5,
  },
  notFoodDescription: {
    fontSize: 15,
    color: colors.textSecondary,
    marginBottom: 12,
    textAlign: 'center',
  },
  notFoodHint: {
    fontSize: 14,
    color: colors.textMuted,
    textAlign: 'center',
    lineHeight: 20,
    marginBottom: 32,
    maxWidth: 280,
  },
  tryAgainButton: {
    backgroundColor: colors.primary,
    paddingHorizontal: 36,
    paddingVertical: 14,
    borderRadius: 14,
  },
  tryAgainText: {
    color: '#000',
    fontWeight: '700',
    fontSize: 16,
  },

  /* Hero */
  heroContainer: {
    height: 320,
    position: 'relative',
  },
  heroImage: {
    width: '100%',
    height: '100%',
  },
  heroPlaceholder: {
    backgroundColor: colors.surfaceElevated,
    alignItems: 'center',
    justifyContent: 'center',
  },
  heroEmoji: {
    fontSize: 80,
  },
  heroOverlay: {
    ...StyleSheet.absoluteFillObject,
    background: 'linear-gradient(transparent 40%, rgba(0,0,0,0.9) 100%)',
    backgroundColor: 'transparent',
    justifyContent: 'flex-end',
  },
  heroInfo: {
    padding: 20,
    paddingBottom: 24,
    background: 'linear-gradient(transparent, rgba(0,0,0,0.85))',
  },
  foodName: {
    fontSize: 28,
    fontWeight: '800',
    color: '#fff',
    marginBottom: 4,
    letterSpacing: -0.5,
    textShadowColor: 'rgba(0,0,0,0.8)',
    textShadowOffset: { width: 0, height: 1 },
    textShadowRadius: 4,
  },
  servingSize: {
    fontSize: 13,
    color: 'rgba(255,255,255,0.75)',
    marginBottom: 4,
  },

  /* Content */
  content: {
    padding: 16,
    gap: 12,
  },

  /* Stats row */
  statsRow: {
    flexDirection: 'row',
    gap: 12,
  },
  calorieCard: {
    flex: 1,
    backgroundColor: colors.surface,
    borderRadius: 16,
    padding: 16,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: colors.border,
  },
  calorieLabel: {
    fontSize: 12,
    color: colors.textMuted,
    fontWeight: '500',
    marginBottom: 4,
    textTransform: 'uppercase',
    letterSpacing: 0.5,
  },
  calorieValue: {
    fontSize: 40,
    fontWeight: '800',
    color: colors.primary,
    lineHeight: 44,
  },
  calorieUnit: {
    fontSize: 12,
    color: colors.textSecondary,
    marginTop: 2,
  },
  healthCard: {
    flex: 1,
    backgroundColor: colors.surface,
    borderRadius: 16,
    padding: 16,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: colors.border,
  },
  healthLabel: {
    fontSize: 12,
    color: colors.textMuted,
    fontWeight: '500',
    marginBottom: 4,
    textTransform: 'uppercase',
    letterSpacing: 0.5,
  },
  healthValue: {
    fontSize: 40,
    fontWeight: '800',
    lineHeight: 44,
  },
  healthMax: {
    fontSize: 18,
    fontWeight: '500',
    color: colors.textMuted,
  },
  healthBarTrack: {
    width: '100%',
    height: 4,
    backgroundColor: colors.border,
    borderRadius: 2,
    marginTop: 8,
    overflow: 'hidden',
  },
  healthBarFill: {
    height: '100%',
    borderRadius: 2,
  },

  /* Card */
  card: {
    backgroundColor: colors.surface,
    borderRadius: 16,
    padding: 16,
    borderWidth: 1,
    borderColor: colors.border,
  },
  cardTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: colors.text,
    marginBottom: 12,
  },
  description: {
    fontSize: 14,
    color: colors.textSecondary,
    lineHeight: 20,
  },

  /* Macros */
  macroSummaryRow: {
    flexDirection: 'row',
    marginBottom: 14,
  },
  macroSummaryItem: {
    flex: 1,
    alignItems: 'center',
  },
  macroSummaryValue: {
    fontSize: 22,
    fontWeight: '800',
  },
  macroSummaryLabel: {
    fontSize: 11,
    color: colors.textMuted,
    marginTop: 2,
    textTransform: 'uppercase',
    letterSpacing: 0.5,
  },
  macroSummaryPct: {
    fontSize: 11,
    fontWeight: '600',
    marginTop: 1,
  },
  macroLegend: {
    flexDirection: 'row',
    height: 6,
    borderRadius: 3,
    overflow: 'hidden',
    marginBottom: 16,
    gap: 2,
  },
  legendSegment: {
    borderRadius: 3,
  },
  macroDetails: {
    marginTop: 4,
  },

  /* Nutrition Facts */
  servingLabel: {
    fontSize: 12,
    color: colors.textMuted,
    marginBottom: 8,
    fontStyle: 'italic',
  },

  /* Confidence */
  confidenceRow: {
    padding: 12,
    alignItems: 'center',
    gap: 6,
  },
  confidenceLabel: {
    fontSize: 13,
    color: colors.textMuted,
  },
  confidenceValue: {
    fontWeight: '700',
  },
  disclaimer: {
    fontSize: 11,
    color: colors.textMuted,
    textAlign: 'center',
    lineHeight: 16,
  },

  /* Captured image (not food) */
  capturedImage: {
    width: '100%',
    height: 200,
  },

  /* Scan again */
  scanAgainButton: {
    backgroundColor: colors.primary,
    borderRadius: 14,
    paddingVertical: 16,
    alignItems: 'center',
    marginTop: 4,
    marginBottom: 20,
  },
  scanAgainText: {
    color: '#000',
    fontWeight: '700',
    fontSize: 16,
  },
});
