import { Ionicons } from "@expo/vector-icons";
import { StyleSheet, View } from "react-native";
import { AppText } from "@/components/AppText";
import { Card } from "@/components/Card";
import { colors } from "@/theme/colors";
import { spacing } from "@/theme/spacing";

type IconName = keyof typeof Ionicons.glyphMap;

export type Skill = {
  id: string;
  title: string;
  level: string;
  badge: string;
  icon: IconName;
};

type SkillItemProps = {
  skill: Skill;
};

export function SkillItem({ skill }: SkillItemProps) {
  return (
    <Card style={styles.card}>
      <View style={styles.iconBox}>
        <Ionicons color={colors.primary} name={skill.icon} size={34} />
      </View>

      <View style={styles.content}>
        <AppText variant="subtitle" style={styles.title}>
          {skill.title}
        </AppText>
        <AppText variant="caption" style={styles.level}>
          {skill.level}
        </AppText>
      </View>

      <View style={styles.badge}>
        <AppText variant="button" style={styles.badgeText}>
          {skill.badge}
        </AppText>
      </View>
    </Card>
  );
}

const styles = StyleSheet.create({
  card: {
    alignItems: "center",
    flexDirection: "row-reverse",
    gap: spacing.md,
    minHeight: 104,
    padding: spacing.md,
  },
  iconBox: {
    alignItems: "center",
    backgroundColor: colors.softBlue,
    borderRadius: 24,
    height: 66,
    justifyContent: "center",
    width: 66,
  },
  content: {
    flex: 1,
  },
  title: {
    fontSize: 22,
  },
  level: {
    fontSize: 16,
  },
  badge: {
    backgroundColor: colors.softBlue,
    borderRadius: 10,
    paddingHorizontal: spacing.sm,
    paddingVertical: spacing.xs,
  },
  badgeText: {
    color: colors.primary,
    fontSize: 14,
  },
});
