import React, { useState } from "react";
import { router } from "expo-router";
import { Ionicons } from "@expo/vector-icons";
import * as ImagePicker from 'expo-image-picker';
import { LinearGradient } from "expo-linear-gradient";
import {
  Alert,
  ScrollView,
  Text,
  TouchableOpacity,
  View,
  StyleSheet,
  Modal,
  TextInput,
  Image,
} from "react-native";

export default function ProfileScreen() {
  const [userName, setUserName] = useState("Alfian Deni");
  const [userRole, setUserRole] = useState("Premium Smartwatch Member");
  const [image, setImage] = useState<string | null>(null);
  const [isModalVisible, setIsModalVisible] = useState(false);
  const [tempName, setTempName] = useState(userName);
  const [tempRole, setTempRole] = useState(userRole);

  const pickImage = async () => {
    let result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      allowsEditing: true,
      aspect: [1, 1],
      quality: 0.8,
    });

    if (!result.canceled) {
      setImage(result.assets[0].uri);
    }
  };

  const handleSaveProfile = () => {
    setUserName(tempName);
    setUserRole(tempRole);
    setIsModalVisible(false);
  };

  const menuItems = [
    { title: "My Orders", icon: "cube-outline", route: "/orders" },
    { title: "Payment Methods", icon: "card-outline", route: "/payment" },
    { title: "Shipping Address", icon: "location-outline", route: "/address" },
    { title: "Help Center", icon: "help-circle-outline", action: "help" },
  ];

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      {/* HEADER dengan Gradient Hijau */}
      <LinearGradient colors={['#004d40', '#00796b']} style={styles.header}>
        <TouchableOpacity 
          style={styles.backButton} 
          onPress={() => router.replace("/(tabs)")} 
        >
          <Ionicons name="arrow-back" size={24} color="#FFFFFF" />
        </TouchableOpacity>

        <TouchableOpacity style={styles.avatarContainer} onPress={pickImage}>
          {image ? (
            <Image source={{ uri: image }} style={styles.avatarImage} />
          ) : (
            <Ionicons name="person" size={70} color="#00796b" />
          )}
          <View style={styles.cameraIcon}>
            <Ionicons name="camera" size={16} color="white" />
          </View>
        </TouchableOpacity>
        <Text style={styles.userName}>{userName}</Text>
        <Text style={styles.userRole}>{userRole}</Text>
        <TouchableOpacity style={styles.editButton} onPress={() => setIsModalVisible(true)}>
          <Text style={styles.editButtonText}>Edit Profile</Text>
        </TouchableOpacity>
      </LinearGradient>

      {/* MODAL EDIT */}
      <Modal visible={isModalVisible} animationType="slide" transparent={true}>
        <View style={styles.modalOverlay}>
          <View style={styles.modalContent}>
            <Text style={styles.modalTitle}>Edit Profile</Text>
            <TextInput style={styles.input} value={tempName} onChangeText={setTempName} placeholder="Name" />
            <TextInput style={styles.input} value={tempRole} onChangeText={setTempRole} placeholder="Role" />
            <View style={styles.modalButtons}>
              <TouchableOpacity onPress={() => setIsModalVisible(false)}><Text style={{color: '#666'}}>Cancel</Text></TouchableOpacity>
              <TouchableOpacity onPress={handleSaveProfile} style={styles.saveButton}><Text style={{color: '#fff'}}>Save</Text></TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>

      {/* CONTENT */}
      <View style={styles.content}>
        <Text style={styles.sectionTitle}>Account Settings</Text>
        {menuItems.map((item) => (
          <TouchableOpacity key={item.title} style={styles.menuItem} onPress={() => item.route ? router.push(item.route as any) : Alert.alert("Help", "Contact support@smartwatchstore.com")}>
            <View style={{ flexDirection: "row", alignItems: "center" }}>
              <Ionicons name={item.icon as any} size={22} color="#00796b" />
              <Text style={styles.menuText}>{item.title}</Text>
            </View>
            <Ionicons name="chevron-forward" size={20} color="#94A3B8" />
          </TouchableOpacity>
        ))}

        <TouchableOpacity onPress={() => router.replace("/login")} style={styles.logoutButton}>
          <Text style={styles.logoutText}>Logout</Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#F8FAFC" },
  header: { paddingTop: 70, paddingBottom: 40, borderBottomLeftRadius: 35, borderBottomRightRadius: 35, alignItems: "center" },
  backButton: { position: 'absolute', left: 20, top: 70 },
  avatarContainer: { width: 120, height: 120, borderRadius: 60, backgroundColor: "#FFFFFF", justifyContent: "center", alignItems: "center", position: 'relative' },
  avatarImage: { width: 120, height: 120, borderRadius: 60 },
  cameraIcon: { position: 'absolute', bottom: 5, right: 5, backgroundColor: '#00796b', padding: 6, borderRadius: 15, borderWidth: 2, borderColor: '#FFF' },
  userName: { fontSize: 28, fontWeight: "bold", color: "#FFFFFF", marginTop: 15 },
  userRole: { color: "#e0f2f1", marginTop: 5 },
  editButton: { marginTop: 15, backgroundColor: "#FFFFFF", paddingHorizontal: 20, paddingVertical: 10, borderRadius: 20 },
  editButtonText: { color: "#00796b", fontWeight: "bold" },
  content: { padding: 20 },
  sectionTitle: { fontSize: 20, fontWeight: "bold", marginBottom: 15, color: "#333" },
  menuItem: { backgroundColor: "#FFFFFF", borderRadius: 18, padding: 18, marginBottom: 12, flexDirection: "row", justifyContent: "space-between", alignItems: "center", elevation: 1 },
  menuText: { marginLeft: 12, fontSize: 16, fontWeight: "600", color: "#333" },
  logoutButton: { backgroundColor: "#EF4444", padding: 18, borderRadius: 18, marginTop: 20 },
  logoutText: { color: "#FFFFFF", textAlign: "center", fontWeight: "bold", fontSize: 16 },
  modalOverlay: { flex: 1, backgroundColor: 'rgba(0,0,0,0.5)', justifyContent: 'center', padding: 20 },
  modalContent: { backgroundColor: '#fff', padding: 25, borderRadius: 20 },
  modalTitle: { fontSize: 20, fontWeight: 'bold', marginBottom: 15 },
  input: { borderBottomWidth: 1, borderColor: '#ccc', padding: 10, marginBottom: 15 },
  modalButtons: { flexDirection: 'row', justifyContent: 'space-between', marginTop: 10, alignItems: 'center' },
  saveButton: { backgroundColor: '#00796b', padding: 10, borderRadius: 10, width: 80, alignItems: 'center' }
});