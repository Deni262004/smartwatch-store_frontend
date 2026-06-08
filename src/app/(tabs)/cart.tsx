import React, { useState, useMemo, useCallback } from "react";
import { Image, ScrollView, Text, TouchableOpacity, View, ActivityIndicator, Alert, Modal, Pressable, StyleSheet } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { router, useLocalSearchParams } from "expo-router";
import { LinearGradient } from "expo-linear-gradient";
import { products as initialProducts } from "@/data/products";

// --- INTERFACES ---
interface Product { id: number; name: string; price: string; image: any; }
interface PaymentMethod { id: string; name: string; type: "E-Wallet" | "Bank Transfer"; brandText: string; brandColor: string; textColor: string; bgColor: string; }

const PAYMENT_METHODS: PaymentMethod[] = [
  { id: "dana", name: "DANA", type: "E-Wallet", brandText: "DANA", brandColor: "#108EE9", textColor: "#FFFFFF", bgColor: "#108EE9" },
  { id: "ovo", name: "OVO", type: "E-Wallet", brandText: "ovo", brandColor: "#4C2A86", textColor: "#FFFFFF", bgColor: "#4C2A86" },
  { id: "bca", name: "BCA", type: "Bank Transfer", brandText: "BCA", brandColor: "#00569E", textColor: "#00569E", bgColor: "#F0F6FA" },
  { id: "bri", name: "BRI", type: "Bank Transfer", brandText: "BRI", brandColor: "#0264B4", textColor: "#FFFFFF", bgColor: "#0264B4" },
];

const CartItem = React.memo(({ product, quantity, isSelected, onToggle, onIncrement, onDecrement, onRemove }: any) => (
  <View style={styles.itemWrapper}>
    <TouchableOpacity onPress={onToggle} style={styles.checkbox}>
      <Ionicons name={isSelected ? "checkbox" : "square-outline"} size={26} color={isSelected ? "#fff" : "#b2dfdb"} />
    </TouchableOpacity>
    <View style={styles.card}>
      <View style={styles.imgPlaceholder}><Image source={product.image} style={styles.productImg} /></View>
      <View style={styles.info}>
        <Text style={styles.productName}>{product.name}</Text>
        <Text style={styles.productPrice}>{product.price}</Text>
        <View style={styles.qtyContainer}>
          <TouchableOpacity onPress={() => onDecrement(product.id)}><Ionicons name="remove-circle-outline" size={20} color="#b2dfdb" /></TouchableOpacity>
          <Text style={styles.qtyText}>{quantity}</Text>
          <TouchableOpacity onPress={() => onIncrement(product.id)}><Ionicons name="add-circle-outline" size={20} color="#fff" /></TouchableOpacity>
        </View>
      </View>
      <TouchableOpacity onPress={() => onRemove(product.id)} style={styles.trash}><Ionicons name="trash-outline" size={18} color="#FF6B6B" /></TouchableOpacity>
    </View>
  </View>
));

export default function CartScreen() {
  const params = useLocalSearchParams();
  const selectedAddress = params.address ? JSON.parse(params.address as string) : null;

  const [cartProducts, setCartProducts] = useState<Product[]>(initialProducts);
  const [quantities, setQuantities] = useState<Record<number, number>>(initialProducts.reduce((acc, p) => ({ ...acc, [p.id]: 1 }), {}));
  const [selectedIds, setSelectedIds] = useState<number[]>(initialProducts.map(p => p.id));
  const [isSheetVisible, setIsSheetVisible] = useState(false);
  const [isProcessing, setIsProcessing] = useState(false);
  const [isSuccessModalVisible, setIsSuccessModalVisible] = useState(false);
  const [selectedPaymentId, setSelectedPaymentId] = useState<string | null>(null);

  const toggleSelect = (id: number) => setSelectedIds(prev => prev.includes(id) ? prev.filter(i => i !== id) : [...prev, id]);
  const handleIncrement = useCallback((id: number) => setQuantities(prev => ({ ...prev, [id]: (prev[id] || 0) + 1 })), []);
  const handleDecrement = useCallback((id: number) => setQuantities(prev => ({ ...prev, [id]: Math.max(1, (prev[id] || 1) - 1) })), []);
  const handleRemove = useCallback((id: number) => { setCartProducts(prev => prev.filter(item => item.id !== id)); setSelectedIds(prev => prev.filter(i => i !== id)); }, []);
  const parsePrice = useCallback((priceStr: string) => parseInt(priceStr.replace(/[^\d]/g, ""), 10) || 0, []);

  const { totalFormatted } = useMemo(() => {
    const filtered = cartProducts.filter(p => selectedIds.includes(p.id));
    const totalRaw = filtered.reduce((sum, p) => sum + parsePrice(p.price) * (quantities[p.id] || 0), 0);
    return { totalFormatted: new Intl.NumberFormat("id-ID", { style: "currency", currency: "IDR", minimumFractionDigits: 0 }).format(totalRaw) };
  }, [cartProducts, quantities, selectedIds, parsePrice]);

  const handleExecutePayment = () => {
    if (!selectedAddress) return Alert.alert("Alamat Belum Dipilih", "Mohon pilih alamat pengiriman terlebih dahulu.");
    if (!selectedPaymentId) return Alert.alert("Pilih Pembayaran", "Pilih metode pembayaran terlebih dahulu.");
    setIsProcessing(true);
    setTimeout(() => { setIsProcessing(false); setIsSheetVisible(false); setIsSuccessModalVisible(true); }, 2000);
  };

  return (
    <LinearGradient colors={['#004d40', '#00796b', '#004d40']} style={styles.container}>
      <ScrollView contentContainerStyle={styles.scrollContent}>
        <Text style={styles.title}>Keranjang</Text>

        <TouchableOpacity style={styles.addressSection} onPress={() => router.push("/address")}>
            <Text style={{fontWeight: '700', marginBottom: 4, color: '#fff'}}>Alamat Pengiriman</Text>
            {selectedAddress ? (
                <View>
                    <Text style={{fontWeight: '600', color: '#fff'}}>{selectedAddress.title}</Text>
                    <Text style={{color: '#e0e0e0', fontSize: 13}}>{selectedAddress.address}</Text>
                </View>
            ) : (
                <Text style={{color: '#b2dfdb', fontWeight: '600'}}>+ Pilih Alamat Pengiriman</Text>
            )}
        </TouchableOpacity>

        {cartProducts.map(p => (
          <CartItem key={p.id} product={p} quantity={quantities[p.id]} isSelected={selectedIds.includes(p.id)} onToggle={() => toggleSelect(p.id)} onIncrement={handleIncrement} onDecrement={handleDecrement} onRemove={handleRemove} />
        ))}
      </ScrollView>

      <View style={styles.footer}>
        <Pressable onPress={() => selectedIds.length > 0 ? setIsSheetVisible(true) : Alert.alert("Pilih produk")} style={styles.checkoutBtn}>
          <Text style={styles.checkoutText}>Checkout ({totalFormatted})</Text>
        </Pressable>
      </View>

      <Modal animationType="slide" transparent visible={isSheetVisible}>
        <View style={styles.modalOverlay}>
          <View style={styles.sheetContent}>
            {PAYMENT_METHODS.map((m) => (
              <TouchableOpacity key={m.id} onPress={() => setSelectedPaymentId(m.id)} style={[styles.payOption, { borderColor: selectedPaymentId === m.id ? "#fff" : "rgba(255,255,255,0.2)" }]}>
                <View style={[styles.brandLogo, { backgroundColor: m.bgColor }]}><Text style={{ color: m.textColor, fontWeight: "900", fontSize: 12 }}>{m.brandText}</Text></View>
                <Text style={styles.payName}>{m.name}</Text>
                {selectedPaymentId === m.id && <Ionicons name="checkmark-circle" size={24} color="#fff" />}
              </TouchableOpacity>
            ))}
            <TouchableOpacity onPress={handleExecutePayment} disabled={isProcessing} style={styles.payBtn}>
              {isProcessing ? <ActivityIndicator color="#FFF" /> : <Text style={styles.payBtnText}>Konfirmasi & Bayar</Text>}
            </TouchableOpacity>
          </View>
        </View>
      </Modal>

      <Modal visible={isSuccessModalVisible} transparent animationType="fade">
        <View style={styles.modalOverlay}><View style={styles.successCard}>
          <Ionicons name="checkmark-circle" size={60} color="#b2dfdb" />
          <Text style={styles.successTitle}>Pembayaran Berhasil</Text>
          <TouchableOpacity onPress={() => { setIsSuccessModalVisible(false); router.replace("/(tabs)"); }} style={styles.homeBtn}><Text style={styles.homeBtnText}>Kembali ke Toko</Text></TouchableOpacity>
        </View></View>
      </Modal>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  scrollContent: { padding: 20, paddingTop: 60, paddingBottom: 150 },
  title: { fontSize: 24, fontWeight: "700", marginBottom: 20, color: "#fff" },
  addressSection: { backgroundColor: "rgba(255,255,255,0.1)", padding: 16, borderRadius: 20, marginBottom: 20, borderWidth: 1, borderColor: "rgba(255,255,255,0.2)" },
  itemWrapper: { flexDirection: "row", alignItems: "center", marginBottom: 16 },
  checkbox: { marginRight: 12 },
  card: { flex: 1, backgroundColor: "rgba(255,255,255,0.1)", borderRadius: 20, padding: 16, flexDirection: "row", alignItems: "center", borderWidth: 1, borderColor: "rgba(255,255,255,0.1)" },
  imgPlaceholder: { width: 70, height: 70, backgroundColor: "rgba(255,255,255,0.2)", borderRadius: 12, justifyContent: "center", alignItems: "center" },
  productImg: { width: "80%", height: "80%", resizeMode: "contain" },
  info: { flex: 1, marginLeft: 16 },
  productName: { fontSize: 15, fontWeight: "600", color: "#fff" },
  productPrice: { fontSize: 13, color: "#b2dfdb", marginTop: 2 },
  qtyContainer: { flexDirection: "row", alignItems: "center", marginTop: 8 },
  qtyText: { marginHorizontal: 10, fontSize: 14, fontWeight: "600", color: "#fff" },
  trash: { padding: 8 },
  footer: { position: "absolute", bottom: 0, left: 0, right: 0, backgroundColor: "#004d40", padding: 24, borderTopWidth: 1, borderColor: "rgba(255,255,255,0.1)" },
  checkoutBtn: { backgroundColor: "#00796b", paddingVertical: 16, borderRadius: 12, alignItems: "center" },
  checkoutText: { color: "#FFF", fontWeight: "600" },
  modalOverlay: { flex: 1, backgroundColor: "rgba(0,0,0,0.6)", justifyContent: "flex-end" },
  sheetContent: { backgroundColor: "#004d40", borderTopLeftRadius: 36, borderTopRightRadius: 36, padding: 28, paddingTop: 30 },
  payOption: { flexDirection: "row", alignItems: "center", padding: 16, marginBottom: 10, borderRadius: 20, borderWidth: 2, backgroundColor: "rgba(255,255,255,0.05)" },
  brandLogo: { width: 50, height: 30, borderRadius: 8, justifyContent: "center", alignItems: "center", marginRight: 16 },
  payName: { flex: 1, fontWeight: "700", color: "#fff" },
  payBtn: { backgroundColor: "#00796b", padding: 18, borderRadius: 22, marginTop: 20, alignItems: "center" },
  payBtnText: { color: "#FFF", fontWeight: "700" },
  successCard: { backgroundColor: "#004d40", borderRadius: 32, padding: 32, alignItems: "center", width: "90%", marginHorizontal: 20 },
  successTitle: { fontSize: 20, fontWeight: "700", marginTop: 16, color: "#fff" },
  homeBtn: { marginTop: 24, padding: 15, backgroundColor: "#00796b", borderRadius: 18, width: "100%" },
  homeBtnText: { color: "#FFF", textAlign: "center", fontWeight: "700" }
});