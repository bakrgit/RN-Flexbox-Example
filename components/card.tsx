import { StyleSheet, Text, View } from "react-native";

interface CardProps {
    postNumber?: number;
    title?: string;
    description?: string;
}

export const Card = ({ title, postNumber , description }: CardProps) => {


    return (
        <View style={styles.card}>
            {
                postNumber ? (<>
                    <Text style={styles.postNumber}>{postNumber}</Text>
                    <View>
                        <Text style={styles.title}>{title || "No title"}</Text>
                        <Text style={styles.description}>{description || "No description"}</Text>
                    </View>
                </>) : <>
                    <View>
                        <Text style={styles.title}>{ "No Data"}</Text>
                    </View>
                </>
            }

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
        flexDirection: "row",
    },
    postNumber: {
        fontSize: 18,
        fontWeight: "bold",
        marginRight: 10,
        color: "blue",
        backgroundColor: "lightblue",
        width: 30,
        height: 30,
        borderRadius: 5,
        textAlign: "center",
        lineHeight: 30,

    }
    ,
    title: {
        fontSize: 18,
        fontWeight: "bold",
        color: "black",

    },
    description: {
        fontSize: 14,
        color: "gray",
        fontWeight: "500",
        marginTop: 5,

    }
})


// export default Card;