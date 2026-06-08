import { View, Text } from "react-native";

export default function BrandSlider() {
  const brands = ["Apple", "Samsung", "Garmin"];

  return (
    <>
      <Text
        style={{
          fontSize: 22,
          fontWeight: "bold",
          marginTop: 30,
          marginBottom: 15,
        }}
      >
        Top Brands
      </Text>

      <View
        style={{
          flexDirection: "row",
          justifyContent: "space-between",
        }}
      >
        {brands.map((brand) => (
          <View
            key={brand}
            style={{
              backgroundColor: "#FFFFFF",
              paddingVertical: 14,
              paddingHorizontal: 20,
              borderRadius: 16,
            }}
          >
            <Text>{brand}</Text>
          </View>
        ))}
      </View>
    </>
  );
}