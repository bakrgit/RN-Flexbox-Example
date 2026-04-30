import { StyleSheet, Text, View } from "react-native";

interface CardLayoutProps {
    card: {
        title: string;
        subtitle: string;
        badge: string;
        content: string;
        footerText: string;
        footerValue: string;
    }
}
export const CardLayout = ({ card }: CardLayoutProps) => {


   return ( <View style={styles.card}>
        {/* card header */}
        <View style={styles.cardHeader}>
            <View>
                <Text style={styles.cardTitle}>{card.title}</Text>
                <Text style={styles.cardSubtitle}>{card.subtitle}</Text>
            </View>
            <View style={styles.badge}>
                <Text style={styles.badgeText}>{card.badge}</Text>
            </View>
        </View>
     
        {/* card content */}
        <View >
            <Text style={styles.cardContentText}>{card.content}</Text>
        </View>
        {/* card progress */}
        <View style={styles.cardProgressContainer}>
            <View style={styles.cardProgressBar} />
        </View>
        {/* card footer */}
        <View style={styles.cardFooter}>
            <Text style={styles.cardFooterText}>{card.footerText}</Text>
            <Text style={styles.cardFooterValue}>{card.footerValue}</Text>
        </View>
    </View>)

}


const styles = StyleSheet.create({
    screen: {
        flex: 1,
        backgroundColor: "#f4f7fb",
    },
    content: {
        paddingHorizontal: 16,
        paddingTop: 12,
        paddingBottom: 20,
        gap: 18,
    },
    header: {
        flexDirection: "row",
        justifyContent: "space-between",
        alignItems: "center",
    },
    greeting: {
        fontSize: 15,
        color: "gray",
        fontWeight: "600",
    },
    title: {
        fontSize: 32,
        fontWeight: "bold",
        marginTop: 4,
    },
    avatar: {
        width: 48,
        height: 48,
        borderRadius: 20,
        backgroundColor: "#0f172a",
        justifyContent: "center",
        alignItems: "center",
    },
    avatarText: {
        color: "white",
        fontSize: 16,
        fontWeight: "bold",
    },
    statsRow: {
        flexDirection: "row",
        gap: 10,
    },
    statCard: {
        backgroundColor: "white",
        borderRadius: 10,
        padding: 16,
        flex: 1,
        shadowColor: "#000",
        shadowOffset: {
            width: 0,
            height: 2,
        },
        shadowOpacity: 0.1,
        shadowRadius: 3.84,
        elevation: 2,
        minHeight: 110,
    },
    statDot: {
        width: 10,
        height: 10,
        borderRadius: 5,
        marginBottom: 18,
    },
    statValue: {
        fontSize: 20,
        fontWeight: "800",
        color: "#111827",
    },
    statLabel: {
        fontSize: 13,
        color: "gray",
        fontWeight: "600",
        marginTop: 4,
    },
    card: {
        backgroundColor: "white",
        borderRadius: 10,
        padding: 16,
        shadowColor: "#000",
        shadowOffset: {
            width: 0,
            height: 2,
        },
        shadowOpacity: 0.1,
        shadowRadius: 3.84,
        elevation: 2,
        minHeight: 170,
    },
    cardHeader: {
        flexDirection: "row",
        justifyContent: "space-between",
        alignItems: "center",
    },
    badge: {
        backgroundColor: "#dcfce7",
        paddingHorizontal: 12,
        paddingVertical: 6,
        borderRadius: 80,

    },
    badgeText: {
        color: "#15803d",
        fontWeight: "800",
        fontSize: 12,
    },
    cardTitle: {
        fontSize: 13,
        fontWeight: "bold",
        color: "#2563eb",
    },
    cardSubtitle: {
        fontSize: 22,
        fontWeight: "bold",
        marginTop: 7,
    },
    cardContentText: {
        fontSize: 13,
        color: "#64748b",
        marginTop: 8,
        fontWeight: "500",
    }
    , cardProgressContainer: {
        height: 10,
        backgroundColor: "#e5e7eb",
        borderRadius: 99,
        marginTop: 18,
        overflow: "hidden",
    },
    cardProgressBar: {
        height: "100%",
        backgroundColor: "#2563eb",
        width: "80%",
        borderRadius: 99,
    },
    cardFooter: {
        flexDirection: "row",
        justifyContent: "space-between",
        marginTop: 10,
    },
    cardFooterText: {
        fontSize: 13,
        color: "#64748b",
        fontWeight: "500",
    },
    cardFooterValue: {
        fontSize: 13,
        color: "#2563eb",
        fontWeight: "800",
    }
});
