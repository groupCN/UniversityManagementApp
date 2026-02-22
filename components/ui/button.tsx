import { TouchableOpacity, StyleSheet, TextStyle } from "react-native";
import { ThemedText } from "../themed-text";
import { ThemedView } from "../themed-view";
import { useThemeColor } from "@/hooks/use-theme-color";
import { BorderRadius, Typography } from "@/constants/theme";

interface ButtonProps {
  title: string;
  onPress: () => void;
  variant?: "primary" | "secondary" | "outline" | "ghost";
  size?: "sm" | "md" | "lg";
  disabled?: boolean;
  style?: any;
  textStyle?: TextStyle;
}

export function Button({
  title,
  onPress,
  variant = "primary",
  size = "md",
  disabled = false,
  style,
  textStyle,
}: ButtonProps) {
  const primaryColor = useThemeColor({}, "primary");
  const backgroundColor = useThemeColor({}, "background");
  const surfaceColor = useThemeColor({}, "surface");
  const borderColor = useThemeColor({}, "border");
  const textColor = useThemeColor({}, "text");
  const textSecondaryColor = useThemeColor({}, "textSecondary");

  const sizeStyles = {
    sm: { paddingVertical: 8, paddingHorizontal: 12 },
    md: { paddingVertical: 12, paddingHorizontal: 16 },
    lg: { paddingVertical: 16, paddingHorizontal: 24 },
  };

  const textSizes = {
    sm: Typography.bodySmall,
    md: Typography.button,
    lg: Typography.bodyLarge,
  };

  const getButtonStyle = () => {
    switch (variant) {
      case "primary":
        return {
          backgroundColor: disabled ? "#94a3b8" : "#075ae0",
        };
      case "secondary":
        return {
          backgroundColor: disabled ? "#e2e8f0" : surfaceColor,
        };
      case "outline":
        return {
          backgroundColor: "transparent",
          borderWidth: 1,
          borderColor: disabled ? "#cbd5e1" : "#075ae0",
        };
      case "ghost":
        return {
          backgroundColor: "transparent",
        };
      default:
        return {};
    }
  };

  const getTextColor = () => {
    if (disabled) return "#94a3b8";
    switch (variant) {
      case "primary":
        return "#ffffff";
      case "secondary":
        return textColor;
      case "outline":
        return "#075ae0";
      case "ghost":
        return "#075ae0";
      default:
        return textColor;
    }
  };

  return (
    <TouchableOpacity
      style={[
        styles.button,
        getButtonStyle(),
        sizeStyles[size],
        { borderRadius: BorderRadius.md },
        style,
      ]}
      onPress={onPress}
      disabled={disabled}
      activeOpacity={0.7}
    >
      <ThemedText
        style={[
          textSizes[size],
          { color: getTextColor(), fontWeight: "500" },
          textStyle,
        ]}
      >
        {title}
      </ThemedText>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  button: {
    alignItems: "center",
    justifyContent: "center",
    flexDirection: "row",
  },
});
