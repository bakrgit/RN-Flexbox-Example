import { Image, StyleSheet, View } from "react-native";
import { colors } from "@/theme/colors";

type AvatarProps = {
  size?: number;
};

const avatarUrl =
  "https://images.unsplash.com/photo-1607746882042-944635dfe10e?q=80&w=400&auto=format&fit=crop";

export function Avatar({ size = 112 }: AvatarProps) {
  return (
    <View
      style={[
        styles.frame,
        {
          borderRadius: size / 2,
          height: size,
          width: size,
        },
      ]}
    >
      <Image source={{ uri: avatarUrl }} style={styles.image} />
    </View>
  );
}

const styles = StyleSheet.create({
  frame: {
    backgroundColor: colors.softBlue,
    borderColor: colors.card,
    borderWidth: 4,
    overflow: "hidden",
  },
  image: {
    height: "100%",
    width: "100%",
  },
});
