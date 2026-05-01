import { Ionicons } from "@expo/vector-icons";
import { DrawerActions, useNavigation } from "@react-navigation/native";
import { StatusBar } from "expo-status-bar";
import { Pressable, ScrollView, StyleSheet, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { AppButton } from "@/components/AppButton";
import { AppText } from "@/components/AppText";
import { SettingRow } from "@/components/SettingRow";
import { colors } from "@/theme/colors";
import { spacing } from "@/theme/spacing";

const settings = [
  { title: "الحساب", icon: "person-outline" },
  { title: "الإشعارات", icon: "notifications-outline" },
  { title: "المظهر", icon: "moon-outline" },
  { title: "الخصوصية", icon: "shield-checkmark-outline" },
  { title: "المساعدة", icon: "help-circle-outline" },
] as const;

export default function SettingsScreen() {
  const navigation = useNavigation();

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar style="dark" />
      <ScrollView
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.header}>
          <Pressable
            onPress={() => navigation.dispatch(DrawerActions.openDrawer())}
            style={styles.headerIcon}
          >
            <Ionicons color="#334155" name="chevron-back" size={34} />
          </Pressable>
          <AppText variant="title" style={styles.headerTitle}>
            الإعدادات
          </AppText>
          <View style={styles.headerIcon} />
        </View>

        <View style={styles.rows}>
          {settings.map((item) => (
            <SettingRow key={item.title} icon={item.icon} title={item.title} />
          ))}
        </View>

        <AppButton
          icon="log-out-outline"
          title="تسجيل الخروج"
          variant="outline"
        />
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
  header: {
    alignItems: "center",
    flexDirection: "row-reverse",
    justifyContent: "space-between",
    marginBottom: spacing.xl,
  },
  headerIcon: {
    alignItems: "center",
    height: 44,
    justifyContent: "center",
    width: 44,
  },
  headerTitle: {
    fontSize: 32,
    textAlign: "center",
  },
  rows: {
    gap: spacing.md,
    marginBottom: spacing.xl,
  },
});
