import { Ionicons } from "@expo/vector-icons";
import { StyleSheet, View } from "react-native";
import { AppText } from "@/components/AppText";
import { Card } from "@/components/Card";
import { colors } from "@/theme/colors";
import { spacing } from "@/theme/spacing";

type IconName = keyof typeof Ionicons.glyphMap;

type StatCardProps = {
  label: string;
  value: string;
  icon: IconName;
};

export function StatCard({ label, value, icon }: StatCardProps) {
  return (
    <Card style={styles.card}>
      <View style={styles.iconBox}>
        <Ionicons color={colors.primary} name={icon} size={30} />
      </View>
      <AppText variant="body" style={styles.label}>
        {label}
      </AppText>
      <AppText variant="title" style={styles.value}>
        {value}
      </AppText>
    </Card>
  );
}

const styles = StyleSheet.create({
  card: {
    alignItems: "center",
    flex: 1,
    minHeight: 160,
    padding: spacing.md,
  },
  iconBox: {
    alignItems: "center",
    backgroundColor: colors.softBlue,
    borderRadius: 20,
    height: 64,
    justifyContent: "center",
    marginBottom: spacing.md,
    width: 64,
  },
  label: {
    color: "#334155",
    marginBottom: spacing.xs,
    textAlign: "center",
  },
  value: {
    color: colors.primary,
    fontSize: 34,
    textAlign: "center",
  },
});
