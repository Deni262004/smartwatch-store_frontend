import React from "react";
import { router } from "expo-router";
import { Ionicons } from "@expo/vector-icons";
import { ScrollView, Text, TouchableOpacity, View, StyleSheet } from "react-native";
import { LinearGradient } from "expo-linear-gradient";

export default function NotificationsScreen() {
  const notifications = [
    { id: 1, title: "Order Delivered", message: "Apple Watch Ultra 3 has been delivered successfully.", time: "2 min ago", icon: "checkmark-circle", color: "#34C759" },
    { id: 2, title: "Flash Sale", message: "Get up to 50% off on premium smartwatches.", time: "1 hour ago", icon: "flash", color: "#FF9500" },
    { id: 4, title: "Payment Successful", message: "Your payment has been confirmed.", time: "Yesterday", icon: "card", color: "#007AFF" },
    { id: 5, title: "New Collection", message: "Check out the latest smartwatch collection.", time: "2 days ago", icon: "watch", color: "#5856D6" },
  ];

  return (
    <LinearGradient colors={['#004d40', '#00796b', '#004d40']} style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()} style={styles.backButton}>
          <Ionicons name="chevron-back" size={24} color="#fff" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Notifications</Text>
        <View style={{ width: 40 }} />
      </View>

      <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
        {notifications.map((item) => (
          <TouchableOpacity key={item.id} activeOpacity={0.8} style={styles.card}>
            {/* Icon dengan Background Transparan dan Warna Asli */}
            <View style={[styles.iconBox, { backgroundColor: "rgba(255,255,255,0.15)" }]}>
              <Ionicons name={item.icon as any} size={22} color={item.color} />
            </View>
            <View style={styles.info}>
              <Text style={styles.title}>{item.title}</Text>
              <Text style={styles.message}>{item.message}</Text>
              <Text style={styles.time}>{item.time}</Text>
            </View>
          </TouchableOpacity>
        ))}

        <TouchableOpacity style={styles.actionButton}>
          <Text style={styles.actionText}>Mark All As Read</Text>
        </TouchableOpacity>
      </ScrollView>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  header: { 
    flexDirection: "row", alignItems: "center", justifyContent: "space-between", 
    paddingTop: 60, paddingHorizontal: 20, paddingBottom: 20, backgroundColor: "rgba(255,255,255,0.1)" 
  },
  headerTitle: { fontSize: 20, fontWeight: "700", color: "#fff", letterSpacing: -0.5 },
  backButton: { width: 40, height: 40, justifyContent: "center", alignItems: "center" },
  scrollContent: { padding: 20 },
  card: { 
    backgroundColor: "rgba(255,255,255,0.1)", borderRadius: 20, padding: 16, marginBottom: 12,
    flexDirection: "row", alignItems: "center", borderWidth: 1, borderColor: "rgba(255,255,255,0.1)"
  },
  iconBox: { width: 48, height: 48, borderRadius: 14, justifyContent: "center", alignItems: "center" },
  info: { flex: 1, marginLeft: 16 },
  title: { fontSize: 15, fontWeight: "600", color: "#fff" },
  message: { fontSize: 14, color: "#e0e0e0", marginTop: 4, lineHeight: 19 },
  time: { fontSize: 12, color: "#b2dfdb", marginTop: 6, fontWeight: "500" },
  actionButton: { 
    marginTop: 20, paddingVertical: 16, borderRadius: 20, 
    backgroundColor: "rgba(255,255,255,0.1)", borderWidth: 1, borderColor: "rgba(255,255,255,0.2)"
  },
  actionText: { color: "#fff", textAlign: "center", fontWeight: "600", fontSize: 15 }
});