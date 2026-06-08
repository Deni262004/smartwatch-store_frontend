import { Image, Text, TouchableOpacity, View } from "react-native";

type ProductCardProps = {
  name: string;
  price: string;
  image: any;
  onPress?: () => void;
  onFavorite?: () => void;
};

export default function ProductCard({
  name,
  price,
  image,
  onPress,
  onFavorite,
}: ProductCardProps) {
  return (
    <View
      style={{
        width: "48%",
        backgroundColor: "#FFFFFF",
        borderRadius: 26,
        padding: 14,
        marginBottom: 16,

        shadowColor: "#000",
        shadowOpacity: 0.08,
        shadowRadius: 14,
        shadowOffset: { width: 0, height: 6 },
        elevation: 5,
      }}
    >
      {/* Favorite Button */}
      <TouchableOpacity
        onPress={onFavorite}
        activeOpacity={0.7}
        style={{
          position: "absolute",
          right: 12,
          top: 12,
          zIndex: 10,
          backgroundColor: "#FFFFFF",
          width: 34,
          height: 34,
          borderRadius: 17,
          alignItems: "center",
          justifyContent: "center",

          shadowColor: "#000",
          shadowOpacity: 0.1,
          shadowRadius: 6,
          elevation: 3,
        }}
      >
        <Text style={{ fontSize: 16 }}>❤️</Text>
      </TouchableOpacity>

      {/* Product Image */}
      <View
        style={{
          backgroundColor: "#F8FAFC",
          borderRadius: 20,
          padding: 10,
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        <Image
          source={image}
          style={{
            width: "100%",
            height: 120,
            resizeMode: "contain",
          }}
        />
      </View>

      {/* Product Name */}
      <Text
        numberOfLines={2}
        style={{
          fontWeight: "700",
          marginTop: 12,
          fontSize: 14,
          color: "#0F172A",
        }}
      >
        {name}
      </Text>

      {/* Rating */}
      <Text
        style={{
          color: "#F59E0B",
          marginTop: 6,
          fontSize: 13,
        }}
      >
        ⭐ 4.9
      </Text>

      {/* Price */}
      <Text
        style={{
          color: "#2563EB",
          marginTop: 6,
          fontWeight: "800",
          fontSize: 15,
        }}
      >
        {price}
      </Text>

      {/* Button */}
      <TouchableOpacity
        onPress={onPress}
        activeOpacity={0.85}
        style={{
          backgroundColor: "#2563EB",
          paddingVertical: 10,
          borderRadius: 14,
          marginTop: 12,

          shadowColor: "#2563EB",
          shadowOpacity: 0.25,
          shadowRadius: 8,
          shadowOffset: { width: 0, height: 4 },
          elevation: 3,
        }}
      >
        <Text
          style={{
            color: "#FFFFFF",
            textAlign: "center",
            fontWeight: "700",
            fontSize: 13,
          }}
        >
          Add to Cart
        </Text>
      </TouchableOpacity>
    </View>
  );
}
