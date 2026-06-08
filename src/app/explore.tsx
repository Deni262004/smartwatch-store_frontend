import { ScrollView, Text, View } from "react-native";

export default function ExploreScreen() {
  return (
    <ScrollView
      style={{
        flex: 1,
        backgroundColor: "#F8FAFC",
      }}
    >
      <View
        style={{
          padding: 20,
          paddingTop: 60,
        }}
      >
        <Text
          style={{
            fontSize: 28,
            fontWeight: "bold",
            color: "#0F172A",
          }}
        >
          Explore Smartwatch
        </Text>

        <Text
          style={{
            color: "#64748B",
            marginTop: 8,
          }}
        >
          Discover the latest smartwatch collections and trends.
        </Text>
      </View>
    </ScrollView>
  );
}