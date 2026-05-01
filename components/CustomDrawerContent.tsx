import { Ionicons } from "@expo/vector-icons";
import { DrawerContentComponentProps } from "@react-navigation/drawer";
import { type Href, router, usePathname } from "expo-router";
import { Pressable, StyleSheet, View } from "react-native";
import { Avatar } from "@/components/Avatar";
import { AppText } from "@/components/AppText";
import { colors } from "@/theme/colors";
import { spacing } from "@/theme/spacing";

const drawerItems = [
  { label: "لوحة التحكم", href: "/", icon: "grid-outline" },
  { label: "المهارات", href: "/skills", icon: "code-slash-outline" },
  { label: "الإعدادات", href: "/settings", icon: "settings-outline" },
] as const;

export function CustomDrawerContent(props: DrawerContentComponentProps) {
  const pathname = usePathname();

  function goTo(href: Href) {
    router.push(href);
    props.navigation.closeDrawer();
  }

  return (
    <View style={styles.container}>
      <View style={styles.profile}>
        <Avatar size={124} />
        <AppText variant="title" style={styles.name}>
          أحمد المطوّر
        </AppText>
        <AppText variant="caption" style={styles.job}>
          مطوّر React Native
        </AppText>
      </View>

      <View style={styles.items}>
        {drawerItems.map((item) => {
          const active = pathname === item.href;

          return (
            <Pressable
              key={item.href}
              onPress={() => goTo(item.href)}
              style={[styles.item, active && styles.activeItem]}
            >
              <Ionicons
                color={colors.primary}
                name={item.icon}
                size={28}
              />
              <AppText
                variant="subtitle"
                style={[styles.itemLabel, active && styles.activeLabel]}
              >
                {item.label}
              </AppText>
            </Pressable>
          );
        })}
      </View>

      <View style={styles.footer}>
        <Pressable style={styles.logout}>
          <Ionicons color={colors.primary} name="log-out-outline" size={30} />
          <AppText variant="subtitle">تسجيل الخروج</AppText>
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: colors.background,
    flex: 1,
    padding: spacing.xl,
  },
  profile: {
    alignItems: "flex-end",
    gap: spacing.sm,
    marginBottom: spacing.xl,
    marginTop: spacing.lg,
  },
  name: {
    fontSize: 30,
    marginTop: spacing.lg,
  },
  job: {
    fontSize: 18,
  },
  items: {
    gap: spacing.md,
  },
  item: {
    alignItems: "center",
    borderRadius: 18,
    flexDirection: "row-reverse",
    gap: spacing.lg,
    minHeight: 64,
    paddingHorizontal: spacing.lg,
  },
  activeItem: {
    backgroundColor: colors.softBlue,
    borderRightColor: colors.primary,
    borderRightWidth: 5,
  },
  itemLabel: {
    flex: 1,
  },
  activeLabel: {
    color: colors.primary,
  },
  footer: {
    borderTopColor: colors.border,
    borderTopWidth: 1,
    marginTop: "auto",
    paddingTop: spacing.lg,
  },
  logout: {
    alignItems: "center",
    flexDirection: "row-reverse",
    gap: spacing.lg,
    minHeight: 64,
  },
});
