import React from 'react';
import { View, StyleSheet } from 'react-native';
import { ThemedView, ThemedViewProps } from '../themed-view';
import { useThemeColor } from '@/hooks/use-theme-color';
import { Elevation, BorderRadius } from '@/constants/theme';

interface CardProps extends ThemedViewProps {
  variant?: 'elevated' | 'outlined' | 'filled';
  padding?: 'none' | 'sm' | 'md' | 'lg';
}

export function Card({ 
  style, 
  variant = 'elevated', 
  padding = 'md',
  ...props 
}: CardProps) {
  const backgroundColor = useThemeColor({}, 'surface');
  const borderColor = useThemeColor({}, 'border');
  
  const paddingStyles = {
    none: {},
    sm: { padding: 12 },
    md: { padding: 16 },
    lg: { padding: 24 },
  };

  const variantStyles = {
    elevated: {
      backgroundColor,
      ...Elevation[2],
      borderRadius: BorderRadius.lg,
    },
    outlined: {
      backgroundColor,
      borderWidth: 1,
      borderColor,
      borderRadius: BorderRadius.lg,
    },
    filled: {
      backgroundColor: useThemeColor({}, 'background'),
      borderRadius: BorderRadius.lg,
    },
  };

  return (
    <ThemedView
      style={[
        styles.card,
        variantStyles[variant],
        paddingStyles[padding],
        style,
      ]}
      {...props}
    />
  );
}

const styles = StyleSheet.create({
  card: {
    overflow: 'hidden',
  },
});