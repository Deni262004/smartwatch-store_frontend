import { router } from "expo-router";
import { Ionicons } from "@expo/vector-icons";
import {
  ScrollView,
  Text,
  TouchableOpacity,
  View,
} from "react-native";

export default function OrdersScreen() {
  const orders = [
    {
      id: "#SW2025001",
      product: "Apple Watch Ultra 3",
      price: "Rp 12.999.000",
      status: "Delivered",
      color: "#22C55E",
    },
    {
      id: "#SW2025002",
      product: "Samsung Galaxy Watch 8",
      price: "Rp 8.999.000",
      status: "Shipping",
      color: "#2563EB",
    },
    {
      id: "#SW2025003",
      product: "Garmin Fenix 8",
      price: "Rp 10.798.000",
      status: "Processing",
      color: "#F59E0B",
    },
  ];

  return (
    <ScrollView
      style={{
        flex: 1,
        backgroundColor: "#F8FAFC",
      }}
      showsVerticalScrollIndicator={false}
    >
      {/* Header */}
      <View
        style={{
          backgroundColor: "#2563EB",
          paddingTop: 70,
          paddingBottom: 30,
          paddingHorizontal: 20,
          borderBottomLeftRadius: 30,
          borderBottomRightRadius: 30,
        }}
      >
        <TouchableOpacity
          onPress={() => router.back()}
          style={{
            width: 45,
            height: 45,
            borderRadius: 22,
            backgroundColor: "rgba(255,255,255,0.2)",
            justifyContent: "center",
            alignItems: "center",
            marginBottom: 20,
          }}
        >
          <Ionicons
            name="arrow-back"
            size={22}
            color="#FFFFFF"
          />
        </TouchableOpacity>

        <Text
          style={{
            color: "#FFFFFF",
            fontSize: 30,
            fontWeight: "bold",
          }}
        >
          My Orders
        </Text>

        <Text
          style={{
            color: "#DBEAFE",
            marginTop: 5,
          }}
        >
          Track your smartwatch orders
        </Text>
      </View>

      <View
        style={{
          padding: 20,
        }}
      >
        {orders.map((order) => (
          <View
            key={order.id}
            style={{
              backgroundColor: "#FFFFFF",
              borderRadius: 20,
              padding: 20,
              marginBottom: 15,
              elevation: 3,
            }}
          >
            <Text
              style={{
                fontWeight: "bold",
                fontSize: 16,
                color: "#0F172A",
              }}
            >
              {order.product}
            </Text>

            <Text
              style={{
                color: "#64748B",
                marginTop: 5,
              }}
            >
              Order ID: {order.id}
            </Text>

            <Text
              style={{
                color: "#2563EB",
                fontWeight: "bold",
                marginTop: 8,
              }}
            >
              {order.price}
            </Text>

            <View
              style={{
                marginTop: 15,
                alignSelf: "flex-start",
                backgroundColor: order.color + "20",
                paddingHorizontal: 12,
                paddingVertical: 6,
                borderRadius: 12,
              }}
            >
              <Text
                style={{
                  color: order.color,
                  fontWeight: "bold",
                }}
              >
                {order.status}
              </Text>
            </View>
          </View>
        ))}
      </View>
    </ScrollView>
  );
}