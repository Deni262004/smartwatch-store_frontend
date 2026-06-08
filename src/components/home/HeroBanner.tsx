import { LinearGradient } from "expo-linear-gradient";
import { Text, TouchableOpacity, View } from "react-native";

export default function HeroBanner() {
  return (
    <LinearGradient
      colors={["#020617", "#0F172A", "#1E3A8A"]}
      start={{ x: 0, y: 0 }}
      end={{ x: 1, y: 1 }}
      style={{
        borderRadius: 30,
        padding: 30,
        marginTop: 20,
        overflow: "hidden",
      }}
    >
      <View
        style={{
          position: "absolute",
          top: -50,
          right: -50,
          width: 180,
          height: 180,
          borderRadius: 90,
          backgroundColor: "rgba(255,255,255,0.08)",
        }}
      />

      <View
        style={{
          position: "absolute",
          bottom: -40,
          right: 30,
          width: 120,
          height: 120,
          borderRadius: 60,
          backgroundColor: "rgba(37,99,235,0.3)",
        }}
      />

      <Text
        style={{
          color: "#FBBF24",
          fontWeight: "bold",
          letterSpacing: 2,
          fontSize: 13,
        }}
      >
        PREMIUM SERIES
      </Text>

      <Text
        style={{
          color: "#FFFFFF",
          fontSize: 34,
          fontWeight: "bold",
          marginTop: 10,
        }}
      >
        Apple Watch
      </Text>

      <Text
        style={{
          color: "#FFFFFF",
          fontSize: 34,
          fontWeight: "bold",
        }}
      >
        Ultra 3
      </Text>

      <Text
        style={{
          color: "#CBD5E1",
          marginTop: 12,
          fontSize: 15,
        }}
      >
        Titanium Design • GPS + Cellular
      </Text>

      <Text
        style={{
          color: "#60A5FA",
          fontSize: 28,
          fontWeight: "bold",
          marginTop: 20,
        }}
      >
        Rp 12.999.000
      </Text>

      <TouchableOpacity
        activeOpacity={0.8}
        style={{
          marginTop: 25,
          backgroundColor: "#2563EB",
          paddingVertical: 14,
          paddingHorizontal: 24,
          borderRadius: 16,
          alignSelf: "flex-start",
        }}
      >
        <Text
          style={{
            color: "#FFFFFF",
            fontWeight: "bold",
            fontSize: 15,
          }}
        >
          Shop Now
        </Text>
      </TouchableOpacity>
    </LinearGradient>
  );
}