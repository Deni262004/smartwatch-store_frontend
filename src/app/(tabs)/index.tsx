import React, { useEffect, useRef, useState, useMemo } from "react";
import {
  ScrollView,
  Text,
  TouchableOpacity,
  View,
  Image,
  Animated,
  FlatList,
  Dimensions,
  StyleSheet,
  Modal,
  Pressable,
  TextInput,
} from "react-native";
import { router } from "expo-router";
import { Ionicons } from "@expo/vector-icons";
import { LinearGradient } from "expo-linear-gradient";
import { products } from "@/data/products";

const { width } = Dimensions.get("window");

const productDetails: Record<string, { desc: string; specs: string[]; history: string }> = {
  Overview: { 
    desc: "Apple Watch Ultra 3 adalah puncak inovasi jam tangan pintar Apple.", 
    specs: ["Titanium 49mm", "Waterproof 100m", "Action Button"],
    history: "Diperkenalkan sebagai seri tangguh (Ultra) untuk memenuhi kebutuhan atlet ekstrem." 
  },
  Design: { 
    desc: "Filosofi desain yang mengutamakan fungsi di atas bentuk.", 
    specs: ["Flat Sapphire Crystal", "Rugged Bezel", "Digital Crown"],
    history: "Dikembangkan dengan meminimalkan material yang tidak perlu." 
  },
  Features: { 
    desc: "Ekosistem kesehatan yang terintegrasi secara mendalam.", 
    specs: ["ECG Sensor", "Fall Detection", "GPS L1 + L5"],
    history: "Evolusi dari riset kesehatan Apple sejak 2015." 
  },
  Technology: { 
    desc: "Ditenagai oleh arsitektur silikon S10 SiP.", 
    specs: ["S10 SiP Chip", "OLED Always-On", "UWB Chip"],
    history: "Proses pembuatan melibatkan integrasi ribuan komponen ke dalam satu sistem." 
  },
  Gallery: { 
    desc: "Estetika presisi industri.", 
    specs: ["High-Res Optics", "Multiple Angles"],
    history: "Galeri ini menangkap detail mikroskopis dari proses perakitan robotik." 
  },
  Films: { 
    desc: "Visualisasi teknis dari teknik manufaktur.", 
    specs: ["4K Video Support", "Demo Reels"],
    history: "Setiap film diproduksi untuk memperlihatkan bagaimana material mentah titanium dibentuk." 
  }
};

export default function HomeScreen() {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedSpec, setSelectedSpec] = useState<{ label: string; image: any; details: { desc: string; specs: string[]; history: string } } | null>(null);
  const floatAnim = useRef(new Animated.Value(0)).current;

  const filteredProducts = useMemo(() => {
    return products.filter((item) => 
      item.name.toLowerCase().includes(searchQuery.toLowerCase())
    );
  }, [searchQuery]);

  useEffect(() => {
    const anim = Animated.loop(
      Animated.sequence([
        Animated.timing(floatAnim, { toValue: -15, duration: 2500, useNativeDriver: true }),
        Animated.timing(floatAnim, { toValue: 0, duration: 2500, useNativeDriver: true }),
      ])
    );
    anim.start();
    return () => anim.stop();
  }, [floatAnim]);

  return (
    <LinearGradient colors={['#004d40', '#00796b', '#004d40']} style={styles.container}>
      <View style={styles.header}>
        <Ionicons name="logo-apple" size={24} color="#fff" />
        {/* Desain Pencarian Baru yang Lebih Profesional */}
        <View style={styles.searchBar}>
          <Ionicons name="search" size={18} color="rgba(255,255,255,0.6)" />
          <TextInput
            style={styles.searchInput}
            placeholder="Cari produk..."
            placeholderTextColor="rgba(255,255,255,0.5)"
            value={searchQuery}
            onChangeText={setSearchQuery}
          />
        </View>
      </View>

      <ScrollView showsVerticalScrollIndicator={false}>
        <Animated.View style={[styles.heroSection, { transform: [{ translateY: floatAnim }] }]}>
          <Image source={products[0].image} style={styles.heroImage} />
          <Text style={styles.heroTitle}>{products[0].name}</Text>
          <Text style={styles.heroPrice}>{products[0].price}</Text>
        </Animated.View>

        <View style={styles.section}>
          <Text style={styles.sectionLabel}>COLLECTIONS</Text>
          <FlatList
            horizontal
            data={filteredProducts}
            keyExtractor={(item) => item.id.toString()}
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.carouselContainer}
            renderItem={({ item }) => (
              <TouchableOpacity onPress={() => router.push(`/product/${item.id}` as any)} style={styles.showcaseCard}>
                <Image source={item.image} style={styles.showcaseImg} />
                <Text style={styles.cardTitle}>{item.name}</Text>
                <Text style={styles.link}>Explore ▹</Text>
              </TouchableOpacity>
            )}
          />
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionLabel}>LEARN ABOUT WATCH</Text>
          <View style={styles.grid}>
            {["Overview", "Design", "Features", "Technology", "Gallery", "Films"].map((label, i) => (
              <TouchableOpacity 
                key={label} 
                style={styles.gridCard}
                onPress={() => setSelectedSpec({ 
                  label, 
                  image: products[i % products.length].image, 
                  details: productDetails[label] 
                })}
              >
                <Image source={products[i % products.length].image} style={styles.gridImg} />
                <Text style={styles.gridLabel}>{label}</Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>

        <Modal
          visible={!!selectedSpec}
          transparent={true}
          animationType="fade"
          onRequestClose={() => setSelectedSpec(null)}
        >
          <Pressable style={styles.modalOverlay} onPress={() => setSelectedSpec(null)}>
            <View style={styles.modalContent}>
              <Image source={selectedSpec?.image} style={styles.modalImg} />
              <Text style={styles.modalTitle}>{selectedSpec?.label}</Text>
              <Text style={styles.modalDesc}>{selectedSpec?.details.desc}</Text>
              <Text style={styles.historyHeading}>Sejarah & Pembuatan</Text>
              <Text style={styles.historyText}>{selectedSpec?.details.history}</Text>
              <View style={{ marginTop: 15 }}>
                {selectedSpec?.details.specs.map((s, idx) => (
                  <Text key={idx} style={styles.specText}>• {s}</Text>
                ))}
              </View>
              <TouchableOpacity onPress={() => setSelectedSpec(null)} style={styles.closeButton}>
                <Text style={styles.closeButtonText}>Tutup</Text>
              </TouchableOpacity>
            </View>
          </Pressable>
        </Modal>

        <View style={styles.footer}>
          <Text style={styles.footerText}>Shop the Apple Online Store, visit an Apple Retail Store, or find a reseller.</Text>
        </View>
      </ScrollView>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  header: { height: 90, flexDirection: "row", alignItems: "center", paddingHorizontal: 20, paddingTop: 20 },
  searchBar: { 
    flex: 1, 
    flexDirection: "row", 
    alignItems: "center", 
    backgroundColor: "rgba(255,255,255,0.15)", 
    paddingHorizontal: 15, 
    borderRadius: 25, 
    marginLeft: 20,
    height: 40,
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.1)"
  },
  searchInput: { marginLeft: 10, fontSize: 14, flex: 1, color: "#fff" },
  heroSection: { height: 500, alignItems: "center", justifyContent: "center" },
  heroImage: { width: 300, height: 300, resizeMode: "contain" },
  heroTitle: { fontSize: 40, fontWeight: "800", color: "#fff", marginTop: 20 },
  heroPrice: { fontSize: 18, color: "#b2dfdb", marginTop: 5 },
  section: { paddingVertical: 40 },
  sectionLabel: { fontSize: 24, fontWeight: "700", textAlign: "center", marginBottom: 30, color: "#fff" },
  carouselContainer: { paddingHorizontal: 20 },
  showcaseCard: { width: width * 0.8, alignItems: "center", padding: 20 },
  showcaseImg: { width: 250, height: 250, resizeMode: "contain" },
  cardTitle: { fontSize: 20, fontWeight: "600", marginTop: 15, color: "#fff" },
  link: { color: "#00e676", fontSize: 14, fontWeight: "600", marginTop: 10 },
  grid: { flexDirection: "row", flexWrap: "wrap", paddingHorizontal: 20, gap: 15, justifyContent: "center" },
  gridCard: { width: "30%", backgroundColor: "#FFF", padding: 20, borderRadius: 12, alignItems: "center", borderWidth: 0.5, borderColor: "#D2D2D7" },
  gridImg: { width: 60, height: 60, resizeMode: "contain" },
  gridLabel: { fontSize: 12, marginTop: 10, color: "#000" },
  modalOverlay: { flex: 1, backgroundColor: 'rgba(0,0,0,0.5)', justifyContent: 'center', padding: 20 },
  modalContent: { backgroundColor: '#FFF', padding: 25, borderRadius: 20 },
  modalImg: { width: 120, height: 120, alignSelf: 'center', marginBottom: 15, resizeMode: 'contain' },
  modalTitle: { fontSize: 20, fontWeight: 'bold', marginBottom: 10, color: '#1D1D1F' },
  modalDesc: { fontSize: 16, color: '#6E6E73', lineHeight: 24 },
  historyHeading: { fontSize: 16, fontWeight: '700', marginTop: 15, marginBottom: 5, color: '#1D1D1F' },
  historyText: { fontSize: 13, color: '#6E6E73', fontStyle: 'italic', lineHeight: 18, marginBottom: 10 },
  specText: { fontSize: 14, color: '#475569', marginBottom: 5, fontWeight: '500' },
  closeButton: { marginTop: 20, backgroundColor: '#0066CC', padding: 12, borderRadius: 10, alignItems: 'center' },
  closeButtonText: { color: '#FFF', fontWeight: '600' },
  footer: { padding: 40, alignItems: "center", borderTopWidth: 1, borderColor: "rgba(255,255,255,0.2)" },
  footerText: { fontSize: 11, color: "#b2dfdb", textAlign: "center" }
});