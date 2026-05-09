import React from "react";
import { View, Text, Image, StyleSheet } from "react-native";
import { scale } from "../Custom_Components/responsive";

const DetailsScreen = ({ route }) => {
  const { item } = route.params;

  return (
    <View style={styles.container}>
      <Image source={{ uri: item.image }} style={styles.image} />

      <Text style={styles.title}>{item.title}</Text>
      <Text style={styles.price}>₹ {item.price}</Text>
      <Text style={styles.desc}>{item.description}</Text>
      <Text style={styles.rating}>⭐ {item.rating.rate}</Text>
    </View>
  );
};

export default DetailsScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: scale(15),
    backgroundColor: "#fff",
  },

  image: {
    width: "100%",
    height: scale(250),
    resizeMode: "contain",
  },

  title: {
    fontSize: scale(16),
    fontWeight: "bold",
    marginTop: scale(10),
  },

  price: {
    fontSize: scale(18),
    color: "green",
    marginVertical: scale(5),
  },

  desc: {
    fontSize: scale(13),
    color: "#555",
  },

  rating: {
    marginTop: scale(10),
    fontSize: scale(14),
    color: "#FF9800",
  },
});