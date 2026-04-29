import { Text } from "react-native";


interface CustomTextProps {
  title: string;
  color?: string;
}

export const CustomText = ({title, color}: CustomTextProps) => {
  return (
    <Text style={{ fontSize: 18, fontWeight: "bold", color: color || "blue" }}>
      {title}
    </Text>
  )
}

// export default CustomText