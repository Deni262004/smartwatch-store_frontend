import React, { useEffect, useRef } from "react";
import {
  Image,
  ScrollView,
  Text,
  TouchableOpacity,
  View,
  StatusBar,
  Animated,
  Alert,
} from "react-native";
import { useLocalSearchParams, useRouter } from "expo-router";
import { Ionicons } from "@expo/vector-icons";
import { LinearGradient } from "expo-linear-gradient";
import { products } from "@/data/products";

export default function ProductDetailScreen() {
  const { id } = useLocalSearchParams();
  const router = useRouter();
  const product = products.find((item) => item.id === Number(id));

  const floatAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.loop(
      Animated.sequence([
        Animated.timing(floatAnim, { toValue: 1, duration: 2500, useNativeDriver: true }),
        Animated.timing(floatAnim, { toValue: 0, duration: 2500, useNativeDriver: true }),
      ])
    ).start();
  }, [floatAnim]);

  const floatInterpolate = floatAnim.interpolate({
    inputRange: [0, 1],
    outputRange: [0, -20],
  });

  const addToCart = () => {
    Alert.alert("Success", `${product?.name} has been added to your cart!`);
  };

  const buyNow = () => {
    router.push({
      pathname: "/checkout",
      params: { id: product?.id },
    });
  };

  if (!product) {
    return (
      <View style={{ flex: 1, justifyContent: "center", alignItems: "center" }}>
        <Text>Product not found</Text>
      </View>
    );
  }

  return (
    <ScrollView style={{ flex: 1, backgroundColor: "#F5F5F7" }} showsVerticalScrollIndicator={false}>
      <StatusBar barStyle="light-content" />
      
      {/* Hero Section dengan Gradient Hijau */}
      <LinearGradient 
        colors={['#004d40', '#00796b']} 
        style={{ 
          height: 420, 
          justifyContent: "center", 
          alignItems: "center", 
          borderBottomLeftRadius: 50, 
          borderBottomRightRadius: 50 
        }}
      >
        <Animated.View style={{ transform: [{ translateY: floatInterpolate }] }}>
          <Image source={product.image} style={{ width: 280, height: 280, resizeMode: "contain" }} />
        </Animated.View>
        
        <TouchableOpacity 
          onPress={() => router.back()} 
          style={{
            position: "absolute", top: 50, left: 20, width: 44, height: 44, borderRadius: 22,
            backgroundColor: "rgba(255,255,255,0.2)", justifyContent: "center", alignItems: "center"
          }}
        >
          <Ionicons name="arrow-back" size={24} color="#FFF" />
        </TouchableOpacity>
      </LinearGradient>

      {/* Content Section */}
      <View style={{ padding: 24 }}>
        <View style={{ backgroundColor: "#00796b", alignSelf: "flex-start", paddingHorizontal: 16, paddingVertical: 6, borderRadius: 20, marginBottom: 12 }}>
          <Text style={{ color: "#FFF", fontSize: 12, fontWeight: "800", letterSpacing: 1 }}>PREMIUM EDITION</Text>
        </View>

        <Text style={{ fontSize: 34, fontWeight: "800", color: "#1C1C1C" }}>{product.name}</Text>

        <View style={{ flexDirection: "row", alignItems: "center", marginVertical: 15 }}>
          <Ionicons name="star" size={18} color="#00796b" />
          <Text style={{ color: "#525252", marginLeft: 6, fontWeight: "600" }}>{product.rating} • 2.450 Reviews</Text>
        </View>

        <Text style={{ fontSize: 32, color: "#004d40", fontWeight: "700" }}>{product.price}</Text>

        <Text style={{ fontSize: 20, fontWeight: "700", color: "#1C1C1C", marginTop: 30, marginBottom: 10 }}>Description</Text>
        <Text style={{ color: "#525252", lineHeight: 26, fontSize: 16 }}>{product.description}</Text>

        {/* Features Theme */}
        <View style={{ marginTop: 30, backgroundColor: "#FFF", padding: 20, borderRadius: 24, borderWidth: 1, borderColor: "#E0E0E0" }}>
          {["AMOLED Display", "Heart Rate Monitor", "GPS Tracking", "Water Resistant"].map((feature, i) => (
            <View key={i} style={{ flexDirection: "row", alignItems: "center", marginBottom: 12 }}>
              <Ionicons name="checkmark-circle" size={18} color="#00796b" />
              <Text style={{ color: "#333", marginLeft: 12, fontSize: 15, fontWeight: "500" }}>{feature}</Text>
            </View>
          ))}
        </View>

        {/* Action Buttons */}
        <View style={{ flexDirection: "row", marginTop: 40, gap: 12, marginBottom: 50 }}>
          <TouchableOpacity 
            onPress={addToCart}
            style={{ flex: 1, height: 60, borderRadius: 24, backgroundColor: "#FFF", justifyContent: "center", alignItems: "center", borderWidth: 1, borderColor: "#00796b" }}
          >
            <Text style={{ color: "#00796b", fontSize: 16, fontWeight: "700" }}>Add to Cart</Text>
          </TouchableOpacity>
          <TouchableOpacity 
            onPress={buyNow}
            style={{ flex: 1, height: 60, borderRadius: 24, backgroundColor: "#00796b", justifyContent: "center", alignItems: "center" }}
          >
            <Text style={{ color: "#FFF", fontSize: 16, fontWeight: "700" }}>Buy Now</Text>
          </TouchableOpacity>
        </View>
      </View>
    </ScrollView>
  );
}