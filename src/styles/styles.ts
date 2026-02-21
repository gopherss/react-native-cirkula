import { StyleSheet } from "react-native";

export const globalStyles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F5F6FA",
  },

  center: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },

  banner: {
    width: "100%",
    height: 240,
  },

  card: {
    marginHorizontal: 16,
    marginTop: -30, // 🔥 hace que la card suba sobre el banner
    padding: 20,
    backgroundColor: "#FFFFFF",
    borderRadius: 20,

    shadowColor: "#000",
    shadowOpacity: 0.1,
    shadowRadius: 12,
    elevation: 5,
  },

  title: {
    fontSize: 24,
    fontWeight: "700",
    marginBottom: 16,
  },

  row: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 12,
  },

  icon: {
    marginRight: 8,
  },

  distance: {
    fontSize: 16,
    color: "#444",
  },

  schedule: {
    fontSize: 16,
    color: "#444",
  },

  badge: {
    flexDirection: "row",
    alignItems: "center",
    alignSelf: "flex-start",
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 20,
    marginTop: 10,
  },

  badgeOpen: {
    backgroundColor: "#E6F9F0",
  },

  badgeClosed: {
    backgroundColor: "#FFEAEA",
  },

  badgeText: {
    fontWeight: "600",
    marginLeft: 6,
  },

  error: {
    color: "red",
  },
});