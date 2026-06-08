import { Text, View } from "react-native";

type Props = {
  title: string;
};

export default function SectionTitle({ title }: Props) {
  return (
    <View
      style={{
        marginTop: 30,
        marginBottom: 15,
      }}
    >
      <Text
        style={{
          fontSize: 22,
          fontWeight: "bold",
          color: "#0F172A",
        }}
      >
        {title}
      </Text>
    </View>
  );
}