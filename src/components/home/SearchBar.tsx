import React from "react";
import { View, TextInput, StyleSheet } from "react-native";
import { Ionicons } from "@expo/vector-icons";

export default function SearchBar({ value, onChangeText }: { value: string, onChangeText: (text: string) => void }) {
  return (
    <View style={styles.searchContainer}>
      <Ionicons name="search-outline" size={20} color="#8E8E93" style={styles.icon} />
      <TextInput
        style={styles.input}
        placeholder="Search smartwatch..."
        placeholderTextColor="#8E8E93"
        value={value}
        onChangeText={onChangeText}
        clearButtonMode="while-editing"
      />
    </View>
  );
}

const styles = StyleSheet.create({
  searchContainer: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#F2F2F7", // Warna abu-abu soft khas Apple
    marginHorizontal: 20,
    marginTop: 20,
    paddingHorizontal: 15,
    borderRadius: 12,
    height: 50,
  },
  icon: {
    marginRight: 10,
  },
  input: {
    flex: 1,
    fontSize: 16,
    color: "#1C1C1E",
  },
});