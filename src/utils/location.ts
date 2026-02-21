import * as Location from "expo-location";

export interface UserLocation {
  latitude: number;
  longitude: number;
}

export const getUserLocation = async (): Promise<UserLocation> => {
  const { status } = await Location.requestForegroundPermissionsAsync();

  if (status !== "granted") {
    throw new Error("Permiso de ubicación denegado");
  }

  const location = await Location.getCurrentPositionAsync({
    accuracy: Location.Accuracy.High,
  });

  return {
    latitude: location.coords.latitude,
    longitude: location.coords.longitude,
  };
};