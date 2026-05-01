import { Ionicons } from "@expo/vector-icons";
import { Pressable, StyleSheet, ViewStyle } from "react-native";
import { AppText } from "@/components/AppText";
import { colors } from "@/theme/colors";
import { spacing } from "@/theme/spacing";

type IconName = keyof typeof Ionicons.glyphMap;

type AppButtonProps = {
  title: string;
  onPress?: () => void;
  icon?: IconName;
  variant?: "primary" | "outline" | "danger";
  style?: ViewStyle;
};

export function AppButton({
  title,
  onPress,
  icon,
  variant = "primary",
  style,
}: AppButtonProps) {
  const isPrimary = variant === "primary";
  const isDanger = variant === "danger";
  const color = isPrimary ? colors.card : isDanger ? colors.danger : colors.primary;

  return (
    <Pressable
      onPress={onPress}
      style={({ pressed }) => [
        styles.button,
        isPrimary && styles.primary,
        variant === "outline" && styles.outline,
        isDanger && styles.danger,
        pressed && styles.pressed,
        style,
      ]}
    >
      {icon ? <Ionicons color={color} name={icon} size={24} /> : null}
      <AppText variant="button" style={{ color }}>
        {title}
      </AppText>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  button: {
    alignItems: "center",
    borderRadius: 18,
    flexDirection: "row-reverse",
    gap: spacing.sm,
    justifyContent: "center",
    minHeight: 58,
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.sm,
  },
  primary: {
    backgroundColor: colors.primary,
  },
  outline: {
    backgroundColor: colors.card,
    borderColor: colors.primary,
    borderWidth: 1.5,
  },
  danger: {
    backgroundColor: colors.card,
    borderColor: colors.danger,
    borderWidth: 1.5,
  },
  pressed: {
    opacity: 0.82,
    transform: [{ scale: 0.99 }],
  },
});
