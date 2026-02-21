import { StoreCardStyle } from '@/src/components/StoreCardStyle';
import { Store } from "@/src/types/store";
import { Ionicons } from "@expo/vector-icons";
import { router } from "expo-router";
import { Image, Text, TouchableOpacity, View } from "react-native";

interface Props {
  store: Store;
}

export const StoreCard = ({ store }: Props) => {
  return (
    <TouchableOpacity
      style={StoreCardStyle.card}
      onPress={() =>
        router.push({
          pathname: `/store/[id]`,
          params: { id: store.id.toString() }
        })} >
      <Image
        source={{ uri: store.bannerUrl }}
        style={StoreCardStyle.banner}
        resizeMode="cover"
      />

      <View style={StoreCardStyle.infoContainer}>
        <View style={StoreCardStyle.row}>
          <Text style={StoreCardStyle.name} numberOfLines={1}>{store.name}</Text>
          <View style={StoreCardStyle.iconRow}>
            <Ionicons name="location-sharp" size={16} color="#ccc" />
            <Text style={StoreCardStyle.subText}>{store.distanceInKm}km</Text>
          </View>
        </View>

        <View style={[StoreCardStyle.row, { justifyContent: 'flex-end', marginTop: 4 }]}>
          <View style={StoreCardStyle.iconRow}>
            <Ionicons name="time-outline" size={16} color="#ccc" />
            <Text style={StoreCardStyle.subText}>
              {store.openTime} / {store.closeTime}
            </Text>
          </View>
        </View>
      </View>
    </TouchableOpacity>
  );
};

