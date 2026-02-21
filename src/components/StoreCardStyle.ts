import { StyleSheet } from "react-native";

export const StoreCardStyle = StyleSheet.create({
  card: {
    backgroundColor: "#fff",
    borderRadius: 8,
    marginBottom: 20,
    marginHorizontal: 15,
    overflow: "hidden",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 4,
  },
  banner: {
    width: "100%",
    height: 140,
    backgroundColor: '#f0f0f0',
  },
  infoContainer: {
    padding: 12,
  },
  row: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  iconRow: {
    flexDirection: "row",
    alignItems: "center",
  },
  name: {
    fontSize: 16,
    fontWeight: "600",
    color: "#444",
    flex: 1,
  },
  subText: {
    fontSize: 12,
    color: "#bbb",
  },
});