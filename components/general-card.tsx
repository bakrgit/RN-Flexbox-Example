import { StyleSheet, Text, View } from "react-native";
interface GeneralCardProps {
    children?: React.ReactNode;
    title?: string;
    backgroundColor?: string;
}

export const GeneralCard = ({children,title,backgroundColor = "white"}: GeneralCardProps) => {

    return (
        <View style={[styles.card, { backgroundColor }]}>
            {children}
            {title && <Text style={styles.title}>{title}</Text>}
        </View>
    )


 }
 
 const styles = StyleSheet.create({
    card: {
        backgroundColor: "white",
        borderRadius: 10,
        padding: 15,
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 5,
        elevation: 3,
        marginTop: 10,
        minWidth: 100,
        minHeight: 100,
    },
    title: {
        fontSize: 18,
        fontWeight: "bold",
        marginTop: 10,
        color: "black",
    }
 })