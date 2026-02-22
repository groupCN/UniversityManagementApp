import { View, StyleSheet } from 'react-native';
import { ThemedText } from '../themed-text';
import { ThemedView } from '../themed-view';
import { useThemeColor } from '@/hooks/use-theme-color';
import { Typography, Elevation } from '@/constants/theme';

interface HeaderProps {
  title: string;
  subtitle?: string;
  showDivider?: boolean;
  style?: any;
}

export function Header({ title, subtitle, showDivider = true, style }: HeaderProps) {
  const backgroundColor = useThemeColor({}, 'surface');
  const textColor = useThemeColor({}, 'text');
  const textSecondaryColor = useThemeColor({}, 'textSecondary');
  const borderColor = useThemeColor({}, 'border');

  return (
    <ThemedView
      style={[
        styles.container,
        { backgroundColor },
        showDivider && { ...Elevation[1] },
        style,
      ]}
    >
      <View style={styles.content}>
        <ThemedText style={[styles.title, { color: textColor }]}>
          {title}
        </ThemedText>
        {subtitle && (
          <ThemedText style={[styles.subtitle, { color: textSecondaryColor }]}>
            {subtitle}
          </ThemedText>
        )}
      </View>
      {showDivider && (
        <View style={[styles.divider, { backgroundColor: borderColor }]} />
      )}
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: {
    paddingTop: 16,
    paddingBottom: 12,
  },
  content: {
    paddingHorizontal: 16,
    paddingBottom: 8,
  },
  title: {
    ...Typography.heading2,
  },
  subtitle: {
    ...Typography.body,
    marginTop: 4,
  },
  divider: {
    height: 1,
    width: '100%',
  },
});