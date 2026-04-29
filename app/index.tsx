import { CardLayout } from "@/components";
import React from "react";
import { ScrollView, StyleSheet, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

const stats = [
  { label: "Balance", value: "$12.8k", color: "#2563eb" },
  { label: "Tasks", value: "24", color: "#16a34a" },
  { label: "Growth", value: "+18%", color: "#f97316" },
];
const cardArray = [
  { title: "Today", subtitle: "Real Layout Example", badge: "Live", content: "A Clean Card Layout made for React Native ,Quik Start and one main card", progress: 80, footerText: "Weekly Progress", footerValue: "80%" },
  { title: "Tomorrow", subtitle: "Another Card Example", badge: "Upcoming", content: "This is another card example to demonstrate the reusability of the card component.", progress: 50, footerText: "Monthly Progress", footerValue: "50%" },
  { title: "This Week 1", subtitle: "Weekly Overview", badge: "Summary", content: "A summary of the week's activities and progress in a clean card layout.", progress: 70, footerText: "Overall Progress", footerValue: "70%" },
  { title: "This Week 2", subtitle: "Detailed Card Example", badge: "Details", content: "A detailed card layout example showcasing various elements and styling options.", progress: 90, footerText: "Completion Rate", footerValue: "90%" },
];
export default function App() {
  return (
    <SafeAreaView style={styles.screen}>
   
        {/* Header */}
        <View style={styles.header}>
          <View >
            <Text style={styles.greeting}>Good Morning</Text>
            <Text style={styles.title}>Dashboard</Text>
          </View>
          <View style={styles.avatar}>
            <Text style={styles.avatarText}>M</Text>
          </View>
        </View>
        {/* Stats Cards */}
        <View style={styles.statsRow}>
          {
            stats.map((item, index) => (
              <View key={index} style={styles.statCard}>
                <View style={[styles.statDot, { backgroundColor: item.color }]} />
                <Text style={styles.statValue}>{item.value}</Text>
                <Text style={styles.statLabel}>{item.label}</Text>

              </View>

            ))
          }
        </View>
        {/* card */}
           <ScrollView contentContainerStyle={styles.content}>
        {
          cardArray.map((card, index) => (
            <CardLayout key={index} card={card} />
          ))
        }

      </ScrollView>
    </SafeAreaView>
  );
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
    paddingHorizontal: 16,
    paddingTop: 12,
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
    paddingHorizontal: 16,
    marginTop: 12,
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
