import { Text, TextProps, StyleSheet } from "react-native";
import { colors } from "@/theme/colors";
import { fontFamily } from "@/theme/typography";

type AppTextVariant = "title" | "subtitle" | "body" | "caption" | "button";

type AppTextProps = TextProps & {
  variant?: AppTextVariant;
};

export function AppText({ variant = "body", style, ...props }: AppTextProps) {
  return <Text {...props} style={[styles.base, styles[variant], style]} />;
}

const styles = StyleSheet.create({
  base: {
    color: colors.text,
    textAlign: "right",
    writingDirection: "rtl",
  },
  title: {
    fontFamily: fontFamily.extraBold,
    fontSize: 32,
    lineHeight: 42,
  },
  subtitle: {
    fontFamily: fontFamily.bold,
    fontSize: 22,
    lineHeight: 32,
  },
  body: {
    fontFamily: fontFamily.regular,
    fontSize: 16,
    lineHeight: 26,
  },
  caption: {
    color: colors.muted,
    fontFamily: fontFamily.light,
    fontSize: 14,
    lineHeight: 22,
  },
  button: {
    fontFamily: fontFamily.bold,
    fontSize: 17,
    lineHeight: 24,
  },
});
