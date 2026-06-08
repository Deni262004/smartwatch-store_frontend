import React, { useState } from "react";
import { Alert, Text, TouchableOpacity, View, StyleSheet, FlatList, Modal, TextInput } from "react-native";
import { useRouter } from "expo-router";
import { Ionicons } from "@expo/vector-icons";

export default function AddressScreen() {
  const router = useRouter();
  const [addresses, setAddresses] = useState([
    { id: 1, title: "Home", name: "Alfian Deni", phone: "+62 812-3456-7890", address: "Jl. Sudirman No. 25, Jakarta" },
  ]);

  const [modalVisible, setModalVisible] = useState(false);
  const [editingId, setEditingId] = useState<number | null>(null);
  const [formData, setFormData] = useState({ title: "", name: "", phone: "", address: "" });

  const handleSelectAddress = (item: any) => {
    // Mengirim data alamat kembali ke cart melalui parameter
    router.push({
      pathname: "/cart", // Pastikan path ini sesuai dengan file cart Anda
      params: { address: JSON.stringify(item) }
    });
  };

  const handleDelete = (id: number) => {
    Alert.alert("Delete", "Yakin hapus alamat ini?", [
      { text: "Batal" },
      { text: "Hapus", style: "destructive", onPress: () => setAddresses(addresses.filter(a => a.id !== id)) }
    ]);
  };

  const handleSave = () => {
    if (editingId) {
      setAddresses(addresses.map(a => a.id === editingId ? { ...a, ...formData } : a));
    } else {
      setAddresses([...addresses, { id: Date.now(), ...formData }]);
    }
    setModalVisible(false);
    setFormData({ title: "", name: "", phone: "", address: "" });
    setEditingId(null);
  };

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()}>
          <Ionicons name="arrow-back" size={24} color="#000" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Shipping Address</Text>
      </View>

      <FlatList
        data={addresses}
        keyExtractor={(item) => item.id.toString()}
        renderItem={({ item }) => (
          // DIBUNGKUS TOUCHABLEOPACITY UNTUK MEMILIH
          <TouchableOpacity style={styles.card} onPress={() => handleSelectAddress(item)}>
            <Text style={styles.title}>{item.title}</Text>
            <Text>{item.name} | {item.phone}</Text>
            <Text style={styles.address}>{item.address}</Text>
            
            <View style={styles.buttonRow}>
              <TouchableOpacity 
                style={styles.editBtn} 
                onPress={(e) => { e.stopPropagation(); setEditingId(item.id); setFormData(item); setModalVisible(true); }}>
                <Text style={styles.btnText}>Edit</Text>
              </TouchableOpacity>
              <TouchableOpacity 
                style={styles.deleteBtn} 
                onPress={(e) => { e.stopPropagation(); handleDelete(item.id); }}>
                <Text style={{color: '#A67C00', fontWeight: '700'}}>Delete</Text>
              </TouchableOpacity>
            </View>
          </TouchableOpacity>
        )}
        ListFooterComponent={
          <TouchableOpacity style={styles.addBtn} onPress={() => { setEditingId(null); setFormData({title:"", name:"", phone:"", address:""}); setModalVisible(true); }}>
            <Text style={styles.addBtnText}>+ Tambah Alamat Baru</Text>
          </TouchableOpacity>
        }
      />

      {/* MODAL TETAP SAMA */}
      <Modal visible={modalVisible} animationType="slide">
        <View style={styles.modalContent}>
          <Text style={styles.headerTitle}>{editingId ? "Edit Alamat" : "Tambah Alamat"}</Text>
          <TextInput placeholder="Judul (Contoh: Home)" style={styles.input} value={formData.title} onChangeText={t => setFormData({...formData, title: t})} />
          <TextInput placeholder="Nama Penerima" style={styles.input} value={formData.name} onChangeText={t => setFormData({...formData, name: t})} />
          <TextInput placeholder="No Telepon" style={styles.input} value={formData.phone} onChangeText={t => setFormData({...formData, phone: t})} />
          <TextInput placeholder="Alamat Lengkap" style={styles.input} value={formData.address} onChangeText={t => setFormData({...formData, address: t})} multiline />
          
          <TouchableOpacity style={styles.saveBtn} onPress={handleSave}>
            <Text style={{color: '#FFF', fontWeight: '800'}}>Simpan Perubahan</Text>
          </TouchableOpacity>
          <TouchableOpacity onPress={() => setModalVisible(false)}><Text style={{textAlign: 'center', marginTop: 15}}>Batal</Text></TouchableOpacity>
        </View>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#FAF9F6", padding: 24 },
  header: { flexDirection: 'row', alignItems: 'center', marginTop: 50, marginBottom: 20 },
  headerTitle: { fontSize: 22, fontWeight: "800", marginLeft: 16 },
  card: { backgroundColor: "#FFF", padding: 20, borderRadius: 20, marginBottom: 15, borderWidth: 1, borderColor: "#EFE1C5" },
  title: { fontSize: 18, fontWeight: "800" },
  address: { marginVertical: 8, color: "#525252" },
  buttonRow: { flexDirection: "row", marginTop: 10 },
  editBtn: { backgroundColor: "#0fd723ff", padding: 10, borderRadius: 10, flex: 1, marginRight: 5, alignItems: 'center' },
  deleteBtn: { backgroundColor: "#FFF", padding: 10, borderRadius: 10, flex: 1, marginLeft: 5, alignItems: 'center', borderWidth: 1, borderColor: "#EFE1C5" },
  btnText: { color: "#FFF", fontWeight: '700' },
  addBtn: { padding: 20, borderWidth: 1, borderColor: "#A67C00", borderStyle: 'dashed', borderRadius: 20, alignItems: 'center' },
  addBtnText: { color: "#A67C00", fontWeight: '800' },
  modalContent: { flex: 1, padding: 40, justifyContent: 'center' },
  input: { borderWidth: 1, borderColor: '#EFE1C5', padding: 15, borderRadius: 15, marginBottom: 15 },
  saveBtn: { backgroundColor: '#1C1C1C', padding: 20, borderRadius: 20, alignItems: 'center' }
});