import { useState } from "react";
import { Pressable, StyleSheet, Text } from "react-native";

interface ButtonProps {
  title?: string;
  onClick: () => void;
  variant?: "primary" | "secondary" | "outline";
}

export const Button = ({title,onClick,variant}: ButtonProps) => {
    const [isPressed, setIsPressed] = useState(false);
  return (
  
    <Pressable style={[styles[variant || "primary"], { marginTop: 5 , padding: 10 }]} onPress={onClick}>
        <Text style={ variant ==="outline" ? styles.textOutline : variant ==="secondary" ? styles.textSecondary : styles.textPrimary}>
          {title === undefined ? "Button" : title} 
        </Text>
    </Pressable>
  )
}

const styles =StyleSheet.create({
    outline: {
        backgroundColor: "transparent",
        borderWidth: 1,
        borderColor: "lightgray",
        borderRadius: 5,
    },
    primary: {
        backgroundColor: "blue",
        color: "white",
        borderRadius: 5,
    },
    secondary: {
        backgroundColor: "green",
        color: "white",
        borderRadius: 15,
    }
    ,textPrimary: {
        color: "white",
        fontSize: 16,
        fontWeight: "bold",
        textAlign: "center",
    },
    textSecondary: {
        color: "white",
        fontSize: 16,
        fontWeight: "bold",
        textAlign: "center",
    },
    textOutline: {
        color: "black",
        fontSize: 16,
        fontWeight: "bold",
        textAlign: "center",
    },

})
// export default Button

