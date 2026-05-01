import { AppButton } from "@/components/AppButton";
import { AppText } from "@/components/AppText";
import { Avatar } from "@/components/Avatar";
import { Card } from "@/components/Card";
import { StatCard } from "@/components/StatCard";
import { colors } from "@/theme/colors";
import { spacing } from "@/theme/spacing";
import { Ionicons } from "@expo/vector-icons";
import { DrawerActions, useNavigation } from "@react-navigation/native";
import { router } from "expo-router";
import { StatusBar } from "expo-status-bar";
import {
  Pressable,
  ScrollView,
  StyleSheet,
  View,
  useWindowDimensions,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function App() {
  const navigation = useNavigation();
  const { width } = useWindowDimensions();
  const compactStats = width < 390;

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar style="dark" />
      <ScrollView
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.topBar}>
          <Pressable
            onPress={() => navigation.dispatch(DrawerActions.openDrawer())}
            style={styles.iconButton}
          >
            <Ionicons color="#334155" name="menu-outline" size={34} />
          </Pressable>

          <View style={styles.notificationWrap}>
            <Ionicons color="#334155" name="notifications-outline" size={32} />
            <View style={styles.dot} />
          </View>
        </View>

        <View style={styles.profileSection}>
          <Avatar size={128} />
          <View style={styles.profileText}>
            <AppText variant="title">أحمد المطوّر</AppText>
            <AppText variant="subtitle" style={styles.job}>
              مطوّر React Native
            </AppText>
            <AppButton
              icon="create-outline"
              onPress={() => router.push("/skills")}
              style={styles.mainButton}
              title="عرض المهارات"
            />
          </View>
        </View>

        <View style={[styles.statsRow, compactStats && styles.statsColumn]}>
          <StatCard icon="folder-outline" label="المشاريع" value="12" />
          <StatCard icon="people-outline" label="المتابعون" value="2.4K" />
          <StatCard icon="checkbox-outline" label="المهام" value="38" />
        </View>

        <Card style={styles.aboutCard}>
          <View style={styles.aboutIcon}>
            <Ionicons color={colors.primary} name="person-outline" size={42} />
          </View>
          <View style={styles.aboutText}>
            <AppText variant="subtitle">نبذة</AppText>
            <AppText variant="body" style={styles.aboutBody}>
              أبني تطبيقات موبايل نظيفة باستخدام Expo و React Native.
            </AppText>
          </View>
        </Card>

        <Card style={styles.actionsCard}>
          <AppText variant="subtitle" style={styles.actionsTitle}>
            إجراءات سريعة
          </AppText>
          <View style={styles.actionsRow}>
            <AppButton
              icon="code-slash-outline"
              onPress={() => router.push("/skills")}
              style={styles.actionButton}
              title=" المهارات"
            />
            <AppButton
              icon="settings-outline"
              onPress={() => router.push("/settings")}
              style={styles.actionButton}
              title=" الإعدادات"
              variant="outline"
            />
          </View>
        </Card>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    backgroundColor: colors.background,
    flex: 1,
  },
  content: {
    padding: spacing.lg,
    paddingBottom: spacing.xl,
  },
  topBar: {
    alignItems: "center",
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: spacing.xl,
  },
  iconButton: {
    padding: spacing.xs,
  },
  notificationWrap: {
    padding: spacing.xs,
  },
  dot: {
    backgroundColor: colors.primary,
    borderRadius: 5,
    height: 10,
    position: "absolute",
    right: 4,
    top: 3,
    width: 10,
  },
  profileSection: {
    alignItems: "center",
    flexDirection: "row-reverse",
    gap: spacing.lg,
    justifyContent: "center",
    marginBottom: spacing.xl,
  },
  profileText: {
    alignItems: "flex-end",
    flex: 1,
  },
  job: {
    color: "#334155",
    marginBottom: spacing.md,
  },
  mainButton: {
    minWidth: 190,
  },
  statsRow: {
    flexDirection: "row-reverse",
    gap: spacing.md,
    marginBottom: spacing.lg,
  },
  statsColumn: {
    flexDirection: "column",
  },
  aboutCard: {
    alignItems: "center",
    flexDirection: "row-reverse",
    gap: spacing.lg,
    marginBottom: spacing.lg,
    padding: spacing.lg,
  },
  aboutIcon: {
    alignItems: "center",
    backgroundColor: colors.softBlue,
    borderRadius: 32,
    height: 82,
    justifyContent: "center",
    width: 82,
  },
  aboutText: {
    flex: 1,
  },
  aboutBody: {
    color: "#334155",
    marginTop: spacing.sm,
  },
  actionsCard: {
    padding: spacing.lg,
  },
  actionsTitle: {
    marginBottom: spacing.md,
  },
  actionsRow: {
    flexDirection: "row-reverse",
    gap: spacing.md,
  },
  actionButton: {
    flex: 1,
    paddingHorizontal: spacing.md,
  },
});
