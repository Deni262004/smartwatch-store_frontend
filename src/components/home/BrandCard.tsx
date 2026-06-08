import { Ionicons } from "@expo/vector-icons";
import { TouchableOpacity, Text, View } from "react-native";
import Animated, {
  FadeInDown,
  ZoomIn,
} from "react-native-reanimated";

type BrandCardProps = {
  title: string;
  icon?: keyof typeof Ionicons.glyphMap;
  onPress?: () => void;
};

export default function BrandCard({
  title,
  icon = "watch-outline",
  onPress,
}: BrandCardProps) {
  return (
    <Animated.View
      entering={FadeInDown.duration(600)}
      style={{
        marginRight: 12,
      }}
    >
      <TouchableOpacity
        activeOpacity={0.85}
        onPress={onPress}
        style={{
          backgroundColor: "#FFFFFF",
          borderRadius: 22,
          paddingHorizontal: 18,
          paddingVertical: 16,
          minWidth: 110,
          alignItems: "center",

          shadowColor: "#000",
          shadowOpacity: 0.08,
          shadowRadius: 12,
          shadowOffset: {
            width: 0,
            height: 4,
          },
          elevation: 5,
        }}
      >
        <Animated.View entering={ZoomIn.delay(200)}>
          <View
            style={{
              width: 52,
              height: 52,
              borderRadius: 26,
              backgroundColor: "#EFF6FF",
              alignItems: "center",
              justifyContent: "center",
              marginBottom: 10,
            }}
          >
            <Ionicons
              name={icon}
              size={24}
              color="#2563EB"
            />
          </View>
        </Animated.View>

        <Text
          numberOfLines={1}
          style={{
            fontSize: 14,
            fontWeight: "700",
            color: "#0F172A",
          }}
        >
          {title}
        </Text>
      </TouchableOpacity>
    </Animated.View>
  );
}