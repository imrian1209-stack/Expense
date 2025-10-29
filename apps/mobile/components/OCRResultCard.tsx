import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  Image,
  TextInput,
  ScrollView,
  TouchableOpacity,
} from 'react-native';
import { Card } from './Card';
import { Button } from './Button';
import { OCRResult, ExpenseCategory } from '../types/receipt';
import {
  COLORS,
  SPACING,
  FONT_SIZES,
  FONT_WEIGHTS,
  BORDER_RADIUS,
} from '../utils/constants';

interface OCRResultCardProps {
  imageUri: string;
  ocrResult: OCRResult;
  onConfirm: (category: ExpenseCategory, editedResult: OCRResult) => void;
  onCancel: () => void;
  loading?: boolean;
}

const CATEGORIES: { value: ExpenseCategory; label: string; emoji: string }[] = [
  { value: 'food', label: 'Food & Dining', emoji: '🍱' },
  { value: 'transport', label: 'Transport', emoji: '🚌' },
  { value: 'shopping', label: 'Shopping', emoji: '🛍️' },
  { value: 'wellness', label: 'Wellness', emoji: '💆' },
  { value: 'entertainment', label: 'Entertainment', emoji: '🎬' },
  { value: 'utilities', label: 'Utilities', emoji: '💡' },
  { value: 'other', label: 'Other', emoji: '📦' },
];

export function OCRResultCard({
  imageUri,
  ocrResult,
  onConfirm,
  onCancel,
  loading = false,
}: OCRResultCardProps) {
  const [selectedCategory, setSelectedCategory] = useState<ExpenseCategory>('food');
  const [editedResult, setEditedResult] = useState<OCRResult>(ocrResult);

  const handleConfirm = () => {
    onConfirm(selectedCategory, editedResult);
  };

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      <Card style={styles.card}>
        <Text style={styles.title}>Review Receipt</Text>

        {/* Receipt Image */}
        <Image source={{ uri: imageUri }} style={styles.image} />

        {/* OCR Results */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Extracted Information</Text>

          <View style={styles.field}>
            <Text style={styles.label}>Merchant</Text>
            <TextInput
              style={styles.input}
              value={editedResult.merchant}
              onChangeText={(text) =>
                setEditedResult({ ...editedResult, merchant: text })
              }
              placeholder="Merchant name"
            />
          </View>

          <View style={styles.field}>
            <Text style={styles.label}>Date</Text>
            <TextInput
              style={styles.input}
              value={editedResult.date}
              onChangeText={(text) =>
                setEditedResult({ ...editedResult, date: text })
              }
              placeholder="YYYY-MM-DD"
            />
          </View>

          <View style={styles.field}>
            <Text style={styles.label}>Total Amount</Text>
            <TextInput
              style={styles.input}
              value={editedResult.total.toString()}
              onChangeText={(text) => {
                const number = parseFloat(text) || 0;
                setEditedResult({ ...editedResult, total: number });
              }}
              keyboardType="decimal-pad"
              placeholder="0.00"
            />
          </View>
        </View>

        {/* Line Items */}
        {editedResult.lineItems && editedResult.lineItems.length > 0 && (
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Items</Text>
            {editedResult.lineItems.map((item, index) => (
              <View key={index} style={styles.lineItem}>
                <Text style={styles.lineItemText} numberOfLines={1}>
                  {item.quantity}x {item.description}
                </Text>
                <Text style={styles.lineItemPrice}>
                  ${item.price.toFixed(2)}
                </Text>
              </View>
            ))}
          </View>
        )}

        {/* Category Selection */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Select Category</Text>
          <View style={styles.categoryGrid}>
            {CATEGORIES.map((category) => (
              <TouchableOpacity
                key={category.value}
                style={[
                  styles.categoryButton,
                  selectedCategory === category.value &&
                    styles.categoryButtonSelected,
                  {
                    backgroundColor:
                      selectedCategory === category.value
                        ? COLORS[category.value]
                        : COLORS.white,
                  },
                ]}
                onPress={() => setSelectedCategory(category.value)}
              >
                <Text style={styles.categoryEmoji}>{category.emoji}</Text>
                <Text
                  style={[
                    styles.categoryLabel,
                    selectedCategory === category.value &&
                      styles.categoryLabelSelected,
                  ]}
                  numberOfLines={1}
                >
                  {category.label}
                </Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>

        {/* Confidence Score */}
        {ocrResult.confidence && (
          <View style={styles.confidenceContainer}>
            <Text style={styles.confidenceText}>
              Confidence: {Math.round(ocrResult.confidence * 100)}%
            </Text>
          </View>
        )}

        {/* Actions */}
        <View style={styles.actions}>
          <Button
            title="Cancel"
            onPress={onCancel}
            variant="outline"
            style={styles.actionButton}
            disabled={loading}
          />
          <Button
            title="Confirm"
            onPress={handleConfirm}
            variant="primary"
            style={styles.actionButton}
            loading={loading}
          />
        </View>
      </Card>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  card: {
    margin: SPACING.md,
  },
  title: {
    fontSize: FONT_SIZES.xl,
    fontWeight: FONT_WEIGHTS.bold,
    color: COLORS.black,
    marginBottom: SPACING.lg,
    textAlign: 'center',
  },
  image: {
    width: '100%',
    height: 200,
    borderRadius: BORDER_RADIUS.md,
    marginBottom: SPACING.lg,
  },
  section: {
    marginBottom: SPACING.lg,
  },
  sectionTitle: {
    fontSize: FONT_SIZES.md,
    fontWeight: FONT_WEIGHTS.semibold,
    color: COLORS.black,
    marginBottom: SPACING.md,
  },
  field: {
    marginBottom: SPACING.md,
  },
  label: {
    fontSize: FONT_SIZES.sm,
    color: COLORS.gray,
    marginBottom: SPACING.xs,
  },
  input: {
    borderWidth: 1,
    borderColor: COLORS.lightGray,
    borderRadius: BORDER_RADIUS.sm,
    padding: SPACING.md,
    fontSize: FONT_SIZES.md,
    color: COLORS.black,
    backgroundColor: COLORS.white,
  },
  lineItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: SPACING.sm,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.lightGray,
  },
  lineItemText: {
    fontSize: FONT_SIZES.sm,
    color: COLORS.black,
    flex: 1,
  },
  lineItemPrice: {
    fontSize: FONT_SIZES.sm,
    fontWeight: FONT_WEIGHTS.semibold,
    color: COLORS.black,
  },
  categoryGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: SPACING.sm,
  },
  categoryButton: {
    width: '48%',
    flexDirection: 'row',
    alignItems: 'center',
    padding: SPACING.md,
    borderRadius: BORDER_RADIUS.md,
    borderWidth: 2,
    borderColor: COLORS.lightGray,
  },
  categoryButtonSelected: {
    borderColor: COLORS.black,
  },
  categoryEmoji: {
    fontSize: FONT_SIZES.lg,
    marginRight: SPACING.sm,
  },
  categoryLabel: {
    fontSize: FONT_SIZES.sm,
    color: COLORS.gray,
    flex: 1,
  },
  categoryLabelSelected: {
    color: COLORS.black,
    fontWeight: FONT_WEIGHTS.semibold,
  },
  confidenceContainer: {
    backgroundColor: COLORS.pastelGreen,
    padding: SPACING.sm,
    borderRadius: BORDER_RADIUS.sm,
    marginBottom: SPACING.lg,
  },
  confidenceText: {
    fontSize: FONT_SIZES.xs,
    color: COLORS.black,
    textAlign: 'center',
  },
  actions: {
    flexDirection: 'row',
    gap: SPACING.md,
  },
  actionButton: {
    flex: 1,
  },
});
