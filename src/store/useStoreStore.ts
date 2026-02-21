import { create } from "zustand";
import { fetchStoreById, fetchStores } from "../api/stores";
import { Store } from "../types/store";
import { getUserLocation } from "../utils/location";

interface Coordinates {
  latitude: number;
  longitude: number;
}

interface StoreState {
  stores: Store[];
  selectedStore: Store | null;
  userLocation: Coordinates | null;
  loading: boolean;
  error: string | null;

  loadStores: () => Promise<void>;
  loadStoreById: (id: number) => Promise<void>;
}

export const useStoreStore = create<StoreState>((set, get) => ({
  stores: [],
  selectedStore: null,
  userLocation: null,
  loading: false,
  error: null,


  loadStores: async () => {
    try {
      set({ loading: true, error: null });
      let location = get().userLocation;

      if (!location) {
        location = await getUserLocation();
      }

      const data = await fetchStores(
        location.latitude,
        location.longitude
      );

      set({
        stores: data.stores,
        userLocation: location,
        loading: false,
      });

    } catch (error) {
      set({
        error: "No se pudieron cargar las tiendas",
        loading: false,
      });
    }
  },

  loadStoreById: async (id: number) => {
    try {
      set({ loading: true, error: null });

      let location = get().userLocation;

      if (!location) {
        location = await getUserLocation();
      }

      const store = await fetchStoreById(
        id,
        location.latitude,
        location.longitude
      );

      set({
        selectedStore: store,
        userLocation: location,
        loading: false,
      });

    } catch (error) {
      set({
        error: "No se pudo cargar la tienda",
        loading: false,
      });
    }
  },


}));