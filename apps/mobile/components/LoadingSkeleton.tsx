import React, { useEffect, useRef } from 'react';
import { View, Animated, StyleSheet, ViewStyle } from 'react-native';
import { COLORS, SPACING, BORDER_RADIUS } from '../utils/constants';

interface LoadingSkeletonProps {
  width?: number | string;
  height?: number;
  style?: ViewStyle;
}

export function LoadingSkeleton({
  width = '100%',
  height = 20,
  style,
}: LoadingSkeletonProps) {
  const animatedValue = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    const animation = Animated.loop(
      Animated.sequence([
        Animated.timing(animatedValue, {
          toValue: 1,
          duration: 1000,
          useNativeDriver: true,
        }),
        Animated.timing(animatedValue, {
          toValue: 0,
          duration: 1000,
          useNativeDriver: true,
        }),
      ])
    );

    animation.start();

    return () => animation.stop();
  }, [animatedValue]);

  const opacity = animatedValue.interpolate({
    inputRange: [0, 1],
    outputRange: [0.3, 0.7],
  });

  return (
    <Animated.View
      style={[styles.skeleton, { width, height, opacity }, style]}
    />
  );
}

export function OCRLoadingSkeleton() {
  return (
    <View style={styles.ocrSkeleton}>
      <LoadingSkeleton height={24} width="60%" style={styles.mb} />
      <LoadingSkeleton height={16} width="40%" style={styles.mb} />
      <LoadingSkeleton height={16} width="30%" style={styles.mb} />

      <View style={styles.divider} />

      <LoadingSkeleton height={16} width="100%" style={styles.mb} />
      <LoadingSkeleton height={16} width="100%" style={styles.mb} />
      <LoadingSkeleton height={16} width="80%" style={styles.mb} />
    </View>
  );
}

const styles = StyleSheet.create({
  skeleton: {
    backgroundColor: COLORS.lightGray,
    borderRadius: BORDER_RADIUS.sm,
  },
  ocrSkeleton: {
    padding: SPACING.lg,
  },
  mb: {
    marginBottom: SPACING.md,
  },
  divider: {
    height: 1,
    backgroundColor: COLORS.lightGray,
    marginVertical: SPACING.lg,
  },
});
