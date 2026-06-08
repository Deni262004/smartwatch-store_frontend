import { useState } from "react";
import { router } from "expo-router";
import { Ionicons } from "@expo/vector-icons";
import {
  Alert,
  ScrollView,
  Text,
  TouchableOpacity,
  View,
} from "react-native";

export default function PaymentScreen() {
  const [selectedMethod, setSelectedMethod] = useState("");

  const paymentMethods = [
    {
      id: 1,
      name: "GoPay",
      icon: "wallet",
      color: "#00AED6",
    },
    {
      id: 2,
      name: "OVO",
      icon: "card",
      color: "#6F2DBD",
    },
    {
      id: 3,
      name: "DANA",
      icon: "cash",
      color: "#108EE9",
    },
    {
      id: 4,
      name: "ShopeePay",
      icon: "bag-handle",
      color: "#EE4D2D",
    },
    {
      id: 5,
      name: "BCA Virtual Account",
      icon: "business",
      color: "#2563EB",
    },
    {
      id: 6,
      name: "Mandiri Virtual Account",
      icon: "card",
      color: "#F59E0B",
    },
  ];

  const handlePayment = () => {
    if (!selectedMethod) {
      Alert.alert(
        "Payment Method",
        "Please select a payment method first."
      );
      return;
    }

    router.push("/order-success");
  };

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
          Payment
        </Text>

        <Text
          style={{
            color: "#DBEAFE",
            marginTop: 5,
          }}
        >
          Choose your payment method
        </Text>
      </View>

      <View
        style={{
          padding: 20,
        }}
      >
        {/* Total */}
        <View
          style={{
            backgroundColor: "#FFFFFF",
            borderRadius: 20,
            padding: 20,
            marginBottom: 20,
            elevation: 2,
          }}
        >
          <Text
            style={{
              color: "#64748B",
            }}
          >
            Total Payment
          </Text>

          <Text
            style={{
              fontSize: 28,
              fontWeight: "bold",
              color: "#2563EB",
              marginTop: 5,
            }}
          >
            Rp 32.796.000
          </Text>
        </View>

        {/* Payment Methods */}
        <Text
          style={{
            fontSize: 22,
            fontWeight: "bold",
            marginBottom: 15,
          }}
        >
          Payment Methods
        </Text>

        {paymentMethods.map((method) => (
          <TouchableOpacity
            key={method.id}
            activeOpacity={0.8}
            onPress={() => setSelectedMethod(method.name)}
            style={{
              backgroundColor:
                selectedMethod === method.name
                  ? "#DBEAFE"
                  : "#FFFFFF",

              borderWidth:
                selectedMethod === method.name ? 2 : 1,

              borderColor:
                selectedMethod === method.name
                  ? "#2563EB"
                  : "#E2E8F0",

              borderRadius: 18,
              padding: 18,
              marginBottom: 12,

              flexDirection: "row",
              alignItems: "center",
              justifyContent: "space-between",
            }}
          >
            <View
              style={{
                flexDirection: "row",
                alignItems: "center",
              }}
            >
              <View
                style={{
                  width: 50,
                  height: 50,
                  borderRadius: 25,
                  backgroundColor: method.color + "20",
                  justifyContent: "center",
                  alignItems: "center",
                }}
              >
                <Ionicons
                  name={method.icon as any}
                  size={24}
                  color={method.color}
                />
              </View>

              <Text
                style={{
                  marginLeft: 15,
                  fontSize: 16,
                  fontWeight: "600",
                  color: "#0F172A",
                }}
              >
                {method.name}
              </Text>
            </View>

            {selectedMethod === method.name && (
              <Ionicons
                name="checkmark-circle"
                size={26}
                color="#2563EB"
              />
            )}
          </TouchableOpacity>
        ))}

        {/* Pay Button */}
        <TouchableOpacity
          activeOpacity={0.8}
          onPress={handlePayment}
          style={{
            backgroundColor: "#2563EB",
            paddingVertical: 18,
            borderRadius: 18,
            marginTop: 20,
            marginBottom: 50,
          }}
        >
          <Text
            style={{
              color: "#FFFFFF",
              textAlign: "center",
              fontWeight: "bold",
              fontSize: 16,
            }}
          >
            Pay Now
          </Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
}