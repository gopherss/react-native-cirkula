import { Store, StoresResponse } from "@/src/types/store";

const BASE_URL = process.env.EXPO_PUBLIC_API_URL!;


export const fetchStores = async (
    latitude: number,
    longitude: number): Promise<StoresResponse> => {
    try {
        const response = await fetch(
            `${BASE_URL}/Stores?latitude=${latitude}&longitude=${longitude}`
        )

        if (!response.ok) throw new Error("Error al obtener tiendas")

        return response.json()
    } catch (error) {
        throw new Error("Error del servicio");
    }
}


export const fetchStoreById = async (
    id: number,
    latitude: number,
    longitude: number): Promise<Store> => {
    try {
        const response = await fetch(
            `${BASE_URL}/Stores/${id}?latitude=${latitude}&longitude=${longitude}`
        );

        if (!response.ok) {
            throw new Error("Error al obtener tienda");
        }

        return response.json();
    } catch (error) {
        throw new Error("Error del servicio");
    }
};
