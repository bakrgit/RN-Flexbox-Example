import {
  Almarai_300Light,
  Almarai_400Regular,
  Almarai_700Bold,
  Almarai_800ExtraBold,
} from "@expo-google-fonts/almarai";
import { Ionicons } from "@expo/vector-icons";
import { useFonts } from "expo-font";
import { Drawer } from "expo-router/drawer";
import { ActivityIndicator, I18nManager, View } from "react-native";
import { GestureHandlerRootView } from "react-native-gesture-handler";
import { AppText } from "@/components/AppText";
import { CustomDrawerContent } from "@/components/CustomDrawerContent";
import { colors } from "@/theme/colors";
import { fontFamily } from "@/theme/typography";

I18nManager.allowRTL(true);

export default function RootLayout() {
  const [fontsLoaded] = useFonts({
    Almarai_300Light,
    Almarai_400Regular,
    Almarai_700Bold,
    Almarai_800ExtraBold,
  });

  if (!fontsLoaded) {
    return (
      <View
        style={{
          alignItems: "center",
          backgroundColor: colors.background,
          flex: 1,
          justifyContent: "center",
        }}
      >
        <ActivityIndicator color={colors.primary} size="large" />
      </View>
    );
  }

  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <Drawer
        drawerContent={(props) => <CustomDrawerContent {...props} />}
        screenOptions={{
          drawerPosition: "right",
          drawerType: "slide",
          headerShown: false,
          drawerActiveTintColor: colors.primary,
          drawerInactiveTintColor: colors.text,
          drawerLabelStyle: {
            fontFamily: fontFamily.bold,
            fontSize: 18,
          },
          headerTitleStyle: {
            fontFamily: fontFamily.bold,
          },
          overlayColor: "rgba(15, 23, 42, 0.45)",
        }}
      >
        <Drawer.Screen
          name="index"
          options={{
            drawerIcon: ({ color, size }) => (
              <Ionicons color={color} name="grid-outline" size={size} />
            ),
            drawerLabel: () => <AppText variant="button">لوحة التحكم</AppText>,
            title: "لوحة التحكم",
          }}
        />
        <Drawer.Screen
          name="skills"
          options={{
            drawerIcon: ({ color, size }) => (
              <Ionicons color={color} name="code-slash-outline" size={size} />
            ),
            drawerLabel: () => <AppText variant="button">المهارات</AppText>,
            title: "المهارات",
          }}
        />
        <Drawer.Screen
          name="settings"
          options={{
            drawerIcon: ({ color, size }) => (
              <Ionicons color={color} name="settings-outline" size={size} />
            ),
            drawerLabel: () => <AppText variant="button">الإعدادات</AppText>,
            title: "الإعدادات",
          }}
        />
      </Drawer>
    </GestureHandlerRootView>
  );
}
