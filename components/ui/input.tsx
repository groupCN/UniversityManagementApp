import { View, TextInput, StyleSheet } from "react-native";
import { ThemedText } from "../themed-text";
import { ThemedView } from "../themed-view";
import { useThemeColor } from "@/hooks/use-theme-color";
import { BorderRadius, Typography } from "@/constants/theme";

interface InputProps {
  label?: string;
  placeholder?: string;
  value: string;
  onChangeText: (text: string) => void;
  error?: string;
  secureTextEntry?: boolean;
  keyboardType?: "default" | "email-address" | "numeric" | "phone-pad";
  autoCapitalize?: "none" | "sentences" | "words" | "characters";
  multiline?: boolean;
  numberOfLines?: number;
  style?: any;
}

export function Input({
  label,
  placeholder,
  value,
  onChangeText,
  error,
  secureTextEntry = false,
  keyboardType = "default",
  autoCapitalize = "sentences",
  multiline = false,
  numberOfLines = 1,
  style,
}: InputProps) {
  const primaryColor = useThemeColor({}, "primary");
  const errorColor = useThemeColor({}, "error");
  const borderColor = useThemeColor({}, "border");
  const textColor = useThemeColor({}, "text");
  const textSecondaryColor = useThemeColor({}, "textSecondary");
  const backgroundColor = useThemeColor({}, "surface");

  return (
    <View style={[styles.container, style]}>
      {label && (
        <ThemedText
          style={[
            styles.label,
            { color: error ? errorColor : textSecondaryColor },
          ]}
        >
          {label}
        </ThemedText>
      )}

      <ThemedView
        style={[
          styles.inputContainer,
          {
            borderColor: error ? errorColor : borderColor,
            backgroundColor,
          },
        ]}
      >
        <TextInput
          style={[
            styles.input,
            {
              color: textColor,
              minHeight: multiline ? 100 : 44,
            },
          ]}
          placeholder={placeholder}
          placeholderTextColor={textSecondaryColor}
          value={value}
          onChangeText={onChangeText}
          secureTextEntry={secureTextEntry}
          keyboardType={keyboardType}
          autoCapitalize={autoCapitalize}
          multiline={multiline}
          numberOfLines={numberOfLines}
          textAlignVertical={multiline ? "top" : "center"}
        />
      </ThemedView>

      {error && (
        <ThemedText style={[styles.error, { color: errorColor }]}>
          {error}
        </ThemedText>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    marginBottom: 16,
  },
  label: {
    ...Typography.bodySmall,
    marginBottom: 8,
    fontWeight: "500",
  },
  inputContainer: {
    borderWidth: 1,
    borderRadius: BorderRadius.md,
  },
  input: {
    ...Typography.body,
    paddingHorizontal: 16,
    paddingVertical: 12,
  },
  error: {
    ...Typography.caption,
    marginTop: 6,
    fontWeight: "500",
  },
});
