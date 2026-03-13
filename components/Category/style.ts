import { StyleSheet } from "react-native";

export const Style = StyleSheet.create({
  itemGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "space-between",
    paddingHorizontal: 16,
    paddingTop: 10,
  },

  itemContainer: {
    width: "23%",
    backgroundColor: "#F2F2F2",
    borderRadius: 12,
    alignItems: "center",
    justifyContent: "center",
    paddingVertical: 12,
    marginBottom: 10,
    height: 100,
  },

  card: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },

  image: {
    width: 100,
    height: 100,
    resizeMode: "contain",
  },

  label: {
    marginTop: 4,
    fontSize: 11,
    fontWeight: "500",
    textAlign: "center",
    color: "#2D2D2D",
  },
});