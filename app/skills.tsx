import { Ionicons } from "@expo/vector-icons";
import { DrawerActions, useNavigation } from "@react-navigation/native";
import { StatusBar } from "expo-status-bar";
import { FlatList, Pressable, StyleSheet, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { AppText } from "@/components/AppText";
import { Card } from "@/components/Card";
import { Skill, SkillItem } from "@/components/SkillItem";
import { colors } from "@/theme/colors";
import { spacing } from "@/theme/spacing";

const skills: Skill[] = [
  { id: "1", title: "React Native", level: "متقدم", badge: "خبير", icon: "logo-react" },
  { id: "2", title: "Expo Router", level: "متقدم", badge: "خبير", icon: "navigate-outline" },
  { id: "3", title: "TypeScript", level: "متقدم", badge: "خبير", icon: "terminal-outline" },
  { id: "4", title: "مكوّنات الواجهة", level: "متقدم", badge: "متقدم", icon: "grid-outline" },
  { id: "5", title: "ربط API", level: "متوسط", badge: "متوسط", icon: "cloud-upload-outline" },
  { id: "6", title: "التصميم المتجاوب", level: "متوسط", badge: "متوسط", icon: "desktop-outline" },
];

export default function SkillsScreen() {
  const navigation = useNavigation();

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar style="dark" />
      <View style={styles.header}>
        <Pressable
          onPress={() => navigation.dispatch(DrawerActions.openDrawer())}
          style={styles.headerIcon}
        >
          <Ionicons color="#334155" name="chevron-back" size={34} />
        </Pressable>
        <AppText variant="title" style={styles.headerTitle}>
          المهارات
        </AppText>
        <View style={styles.headerIcon} />
      </View>

      <FlatList
        contentContainerStyle={styles.listContent}
        data={skills}
        ItemSeparatorComponent={() => <View style={styles.separator} />}
        keyExtractor={(item) => item.id}
        ListEmptyComponent={
          <Card style={styles.emptyCard}>
            <AppText variant="body">لا توجد مهارات لعرضها الآن.</AppText>
          </Card>
        }
        ListFooterComponent={
          <AppText variant="caption" style={styles.footer}>
            نهاية قائمة المهارات
          </AppText>
        }
        ListHeaderComponent={
          <Card style={styles.summaryCard}>
            <View style={styles.summaryIcon}>
              <Ionicons color={colors.primary} name="code-slash-outline" size={38} />
            </View>
            <View style={styles.summaryText}>
              <AppText variant="title" style={styles.summaryCount}>
                6 مهارات
              </AppText>
              <AppText variant="body" style={styles.summarySubtitle}>
                المهارات التقنية والخبرات
              </AppText>
            </View>
          </Card>
        }
        renderItem={({ item }) => <SkillItem skill={item} />}
        showsVerticalScrollIndicator={false}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    backgroundColor: colors.background,
    flex: 1,
  },
  header: {
    alignItems: "center",
    flexDirection: "row-reverse",
    justifyContent: "space-between",
    paddingHorizontal: spacing.lg,
    paddingTop: spacing.sm,
  },
  headerIcon: {
    alignItems: "center",
    height: 44,
    justifyContent: "center",
    width: 44,
  },
  headerTitle: {
    fontSize: 30,
    textAlign: "center",
  },
  listContent: {
    padding: spacing.lg,
    paddingBottom: spacing.xl,
  },
  summaryCard: {
    alignItems: "center",
    flexDirection: "row-reverse",
    gap: spacing.lg,
    marginBottom: spacing.lg,
    padding: spacing.lg,
  },
  summaryIcon: {
    alignItems: "center",
    backgroundColor: colors.softBlue,
    borderRadius: 28,
    height: 76,
    justifyContent: "center",
    width: 76,
  },
  summaryText: {
    flex: 1,
  },
  summaryCount: {
    color: colors.primary,
    fontSize: 28,
  },
  summarySubtitle: {
    color: "#334155",
  },
  separator: {
    height: spacing.md,
  },
  emptyCard: {
    padding: spacing.lg,
  },
  footer: {
    paddingTop: spacing.lg,
    textAlign: "center",
  },
});
