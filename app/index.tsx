import { StoreCard } from "@/src/components/StoreCard";
import useHomeScreen from "@/src/hooks/use-HomeScreen";

import { ActivityIndicator, FlatList, Text, View } from "react-native";

export default function HomeScreen() {
  const { loading, error, stores, refreshing, onRefresh } = useHomeScreen();

  if (loading) return <ActivityIndicator size="large" />

  if (error) return <Text>{error}</Text>

  return (
    <View style={{ flex: 1, padding: 16 }}>
      <FlatList
        data={stores}
        keyExtractor={(item) => item.id.toString()}
        renderItem={({ item }) => (
          <StoreCard store={item} />
        )}
        refreshing={refreshing}
        onRefresh={onRefresh}
        progressViewOffset={20}
      />
    </View>
  )
}