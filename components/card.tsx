import { PropsWithChildren } from "react";
import { Platform, StyleSheet, View, ViewStyle } from "react-native";
import { colors } from "@/theme/colors";

type CardProps = PropsWithChildren<{
  style?: ViewStyle;
}>;

export function Card({ children, style }: CardProps) {
  return <View style={[styles.card, style]}>{children}</View>;
}

export const softShadow = Platform.select({
  ios: {
    shadowColor: "#94A3B8",
    shadowOffset: { width: 0, height: 14 },
    shadowOpacity: 0.16,
    shadowRadius: 28,
  },
  android: {
    elevation: 5,
  },
  default: {
    boxShadow: "0 14px 28px rgba(148, 163, 184, 0.16)",
  },
});

const styles = StyleSheet.create({
  card: {
    backgroundColor: colors.card,
    borderRadius: 24,
    borderWidth: 1,
    borderColor: "#FFFFFF",
    ...softShadow,
  },
});
