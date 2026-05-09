import React, { useEffect, useState, useCallback, useMemo } from "react";
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  TouchableOpacity,
  Image,
} from "react-native";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { getUsers } from "../Api/Api";
import { scale } from "../Custom_Components/responsive";

const HomeScreen = ({ navigation }) => {
  const [email, setEmail] = useState("");
  const [products, setProducts] = useState([]);

  useEffect(() => {
    loadEmail();
    fetchProducts();
  }, []);

  // EMAIL
  const loadEmail = async () => {
    try {
      const stored = await AsyncStorage.getItem("userEmail");
      if (stored) setEmail(stored);
    } catch (e) {
      console.log(e);
    }
  };

  // API CALL
  const fetchProducts = async () => {
    try {
      const data = await getUsers();
      setProducts(data);
    } catch (e) {
      console.log(e);
    }
  };

  // MEMO DATA
  const memoData = useMemo(() => products, [products]);

  // NAVIGATION
  const handlePress = useCallback(
    (item) => {
      navigation.navigate("DetailScreen", { item });
    },
    [navigation]
  );

  // RENDER ITEM
  const renderItem = useCallback(
    ({ item }) => {
      return (
        <TouchableOpacity
          style={styles.card}
          onPress={() => handlePress(item)}
          activeOpacity={0.8}
        >
          <Image source={{ uri: item.image }} style={styles.image} />

          <Text numberOfLines={2} style={styles.title}>
            {item.title}
          </Text>

          <View style={styles.row}>
            <Text style={styles.price}>₹ {item.price}</Text>
            <Text style={styles.rating}>⭐ {item.rating?.rate}</Text>
          </View>
        </TouchableOpacity>
      );
    },
    [handlePress]
  );

  return (
    <View style={styles.container}>
      {/* TOP EMAIL */}
      <Text style={styles.email}> User : {email}</Text>

      {/* FLATLIST */}
      <FlatList
        data={memoData}
        keyExtractor={(item) => item.id.toString()}
        renderItem={renderItem}
        showsVerticalScrollIndicator={false}

        // 🔥 IMPORTANT FIXES FOR SCROLL
        contentContainerStyle={styles.listContainer}
        keyboardShouldPersistTaps="handled"
        nestedScrollEnabled
      />
    </View>
  );
};

export default HomeScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1, // 🔥 MUST FOR SCROLL
    backgroundColor: "#F4F6F8",
    padding: scale(10),
  },

  email: {
    marginTop: scale(20),
    marginBottom: scale(10),
    fontSize: scale(14),
    backgroundColor: "#E8F0FE",
    alignSelf: "flex-start",
    padding: scale(6),
    borderRadius: scale(6),
  },

  listContainer: {
    paddingBottom: scale(80), // 🔥 IMPORTANT FOR SCROLL SPACE
  },

  card: {
    backgroundColor: "#fff",
    borderRadius: scale(12),
    padding: scale(10),
    marginBottom: scale(12),
    elevation: 3,
  },

  image: {
    width: "100%",
    height: scale(180),
    resizeMode: "contain",
    marginBottom: scale(10),
  },

  title: {
    fontSize: scale(14),
    fontWeight: "600",
  },

  row: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginTop: scale(8),
  },

  price: {
    fontSize: scale(16),
    fontWeight: "bold",
    color: "#1B5E20",
  },

  rating: {
    fontSize: scale(14),
    color: "#FF9800",
  },
});