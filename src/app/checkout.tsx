import React, { useState } from "react";
import { View, Text, TouchableOpacity, ScrollView, StatusBar, StyleSheet, Alert } from "react-native";
import { useRouter } from "expo-router";
import { Ionicons } from "@expo/vector-icons";

// Menggunakan data yang sama persis dengan cart.tsx
const PAYMENT_METHODS = [
  { id: "dana", name: "DANA", brandText: "DANA", brandColor: "#108EE9", textColor: "#FFFFFF", bgColor: "#108EE9" },
  { id: "ovo", name: "OVO", brandText: "ovo", brandColor: "#4C2A86", textColor: "#FFFFFF", bgColor: "#4C2A86" },
  { id: "bca", name: "BCA", brandText: "BCA", brandColor: "#00569E", textColor: "#00569E", bgColor: "#F0F6FA" },
  { id: "bri", name: "BRI", brandText: "BRI", brandColor: "#0264B4", textColor: "#FFFFFF", bgColor: "#0264B4" },
];

export default function CheckoutScreen() {
  const router = useRouter();
  const [selectedPaymentId, setSelectedPaymentId] = useState<string | null>(null);

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      <StatusBar barStyle="dark-content" />
      
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()} style={styles.backButton}>
          <Ionicons name="arrow-back" size={24} color="#000" />
        </TouchableOpacity>
        <Text style={styles.title}>Checkout</Text>
      </View>

      {/* Summary */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Ringkasan</Text>
        <View style={styles.card}>
          <View style={styles.row}>
            <Text style={styles.label}>Subtotal</Text>
            <Text style={styles.value}>Rp 299.000</Text>
          </View>
          <View style={styles.row}>
            <Text style={styles.label}>Pengiriman</Text>
            <Text style={styles.value}>Rp 10.000</Text>
          </View>
        </View>
      </View>

      {/* Payment Methods (Identik dengan cart.tsx) */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Metode Pembayaran</Text>
        {PAYMENT_METHODS.map((m) => (
          <TouchableOpacity 
            key={m.id} 
            onPress={() => setSelectedPaymentId(m.id)} 
            style={[styles.payOption, { borderColor: selectedPaymentId === m.id ? m.brandColor : "#F1F5F9" }]}
          >
            <View style={[styles.brandLogo, { backgroundColor: m.bgColor }]}>
              <Text style={{ color: m.textColor, fontWeight: "900", fontSize: 12 }}>{m.brandText}</Text>
            </View>
            <Text style={styles.payName}>{m.name}</Text>
            {selectedPaymentId === m.id && <Ionicons name="checkmark-circle" size={24} color={m.brandColor} />}
          </TouchableOpacity>
        ))}
      </View>

      {/* Footer Action */}
      <View style={styles.footer}>
        <TouchableOpacity 
          style={[styles.payBtn, { opacity: selectedPaymentId ? 1 : 0.5 }]} 
          disabled={!selectedPaymentId}
          onPress={() => Alert.alert("Berhasil", "Pembayaran sedang diproses")}
        >
          <Text style={styles.payBtnText}>Konfirmasi & Bayar</Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#F5F5F7" },
  header: { flexDirection: 'row', alignItems: 'center', padding: 20, paddingTop: 60 },
  title: { fontSize: 24, fontWeight: "700", marginLeft: 16 },
  backButton: { width: 40, height: 40, borderRadius: 20, backgroundColor: '#FFF', justifyContent: 'center', alignItems: 'center', borderWidth: 0.5, borderColor: '#D2D2D7' },
  section: { paddingHorizontal: 20, marginBottom: 20 },
  sectionTitle: { fontSize: 18, fontWeight: "600", marginBottom: 12 },
  card: { backgroundColor: "#FFF", borderRadius: 20, padding: 20, borderWidth: 0.5, borderColor: "#D2D2D7" },
  row: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 8 },
  label: { color: "#86868B" },
  value: { fontWeight: "600" },
  payOption: { flexDirection: "row", alignItems: "center", padding: 16, marginBottom: 10, borderRadius: 20, borderWidth: 2, backgroundColor: "#FFF" },
  brandLogo: { width: 50, height: 30, borderRadius: 8, justifyContent: "center", alignItems: "center", marginRight: 16 },
  payName: { flex: 1, fontWeight: "700" },
  footer: { padding: 24, paddingBottom: 50 },
  payBtn: { backgroundColor: "#000", padding: 18, borderRadius: 22, alignItems: "center" },
  payBtnText: { color: "#FFF", fontWeight: "700" }
});