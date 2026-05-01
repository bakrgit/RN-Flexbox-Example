import { Ionicons } from "@expo/vector-icons";
import { StyleSheet, View } from "react-native";
import { AppText } from "@/components/AppText";
import { Card } from "@/components/Card";
import { colors } from "@/theme/colors";
import { spacing } from "@/theme/spacing";

type IconName = keyof typeof Ionicons.glyphMap;

type SettingRowProps = {
  title: string;
  icon: IconName;
};

export function SettingRow({ title, icon }: SettingRowProps) {
  return (
    <Card style={styles.row}>
      <View style={styles.iconBox}>
        <Ionicons color={colors.primary} name={icon} size={30} />
      </View>
      <AppText variant="subtitle" style={styles.title}>
        {title}
      </AppText>
      <Ionicons color="#334155" name="chevron-back" size={28} />
    </Card>
  );
}

const styles = StyleSheet.create({
  row: {
    alignItems: "center",
    flexDirection: "row-reverse",
    gap: spacing.md,
    minHeight: 96,
    paddingHorizontal: spacing.lg,
  },
  iconBox: {
    alignItems: "center",
    backgroundColor: colors.softBlue,
    borderRadius: 22,
    height: 58,
    justifyContent: "center",
    width: 58,
  },
  title: {
    flex: 1,
  },
});
