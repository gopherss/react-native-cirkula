import { useStoreStore } from "@/src/store/useStoreStore";
import { globalStyles } from "@/src/styles/styles";
import { Ionicons } from "@expo/vector-icons";
import { Stack, useLocalSearchParams } from "expo-router";
import { useEffect } from "react";
import {
    ActivityIndicator,
    Image,
    Text,
    View,
} from "react-native";

export default function StoreDetail() {
    const { id } = useLocalSearchParams();
    const { selectedStore, loadStoreById, loading, error } = useStoreStore();

    useEffect(() => {
        if (id) {
            loadStoreById(Number(id));
        }
    }, [id]);

    if (loading)
        return (
            <View style={globalStyles.center}>
                <ActivityIndicator size="large" />
            </View>
        );

    if (error)
        return (
            <View style={globalStyles.center}>
                <Text style={globalStyles.error}>{error}</Text>
            </View>
        );

    if (!selectedStore)
        return (
            <View style={globalStyles.center}>
                <Text>Tienda no encontrada</Text>
            </View>
        );

    return (
        <View style={globalStyles.container}>
            <Stack.Screen
                options={{
                    title: selectedStore?.name ?? "Detalle",
                    headerStyle: { backgroundColor: "#02A9AB" },
                    headerTintColor: "#FFF",
                    headerTitleAlign: "center",
                }}
            />
            <Image
                source={{ uri: selectedStore.bannerUrl }}
                style={globalStyles.banner}
            />

            <View style={globalStyles.card}>
                <Text style={globalStyles.title}>{selectedStore.name}</Text>

                <View style={globalStyles.row}>
                    <Ionicons
                        name="location-outline"
                        size={18}
                        color="#444"
                        style={globalStyles.icon} />
                    <Text style={globalStyles.distance}>
                        {selectedStore.distanceInKm.toFixed(1)} Km
                    </Text>
                </View>

                <View style={globalStyles.row}>
                    <Ionicons
                        name="time-outline"
                        size={18}
                        color="#444"
                        style={globalStyles.icon}
                    />
                    <Text style={globalStyles.schedule}>
                        {selectedStore.openTime} - {selectedStore.closeTime}
                    </Text>
                </View>

                <View
                    style={[
                        globalStyles.badge,
                        selectedStore.isOpen
                            ? globalStyles.badgeOpen
                            : globalStyles.badgeClosed,
                    ]}
                >
                    <Ionicons
                        name={selectedStore.isOpen ? "checkmark-circle" : "close-circle"}
                        size={16}
                        color={selectedStore.isOpen ? "#0E9F6E" : "#E02424"}
                    />
                    <Text style={globalStyles.badgeText}>
                        {selectedStore.isOpen ? " Abierto" : " Cerrado"}
                    </Text>
                </View>
            </View>
        </View>
    );
}