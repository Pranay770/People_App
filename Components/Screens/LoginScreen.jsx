import React, { useState, useRef } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
} from "react-native";

import AsyncStorage from "@react-native-async-storage/async-storage";
import { useNavigation } from "@react-navigation/native";

import CustomModal from "../Custom_Components/CustomModal";
import {
  scale,
  verticalScale,
  moderateScale,
} from "../Custom_Components/responsive";

const LoginScreen = () => {
  const navigation = useNavigation();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [errorMsg, setErrorMsg] = useState("");
  const [modalVisible, setModalVisible] = useState(false);

  const emailRef = useRef(null);
  const passwordRef = useRef(null);

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  const clearEmail = () => {
    setEmail("");
    emailRef.current?.clear();
  };

  

  const clearPassword = () => {
    setPassword("");
    passwordRef.current?.clear();
  };

  const handleLogin = async () => {
    if (email.length === 0) {
      setErrorMsg("Email required");
      setModalVisible(true);
      return;
    } else if (!emailRegex.test(email)) {
      setErrorMsg("Invalid email format");
      setModalVisible(true);
      return;
    } else if (password.length < 6) {
      setErrorMsg("Password must be at least 6 characters");
      setModalVisible(true);
      return;
    } else {
      await AsyncStorage.setItem("userEmail", email);
      navigation.navigate("Home");
    }
  };

  return (
    <View style={styles.container}>
      
      {/* TITLE */}
      <Text style={styles.title}>Welcome Back 👋</Text>
      <Text style={styles.subtitle}>Login to continue</Text>

      {/* CARD */}
      <View style={styles.card}>

        {/* EMAIL */}
        <Text style={styles.label}>Email</Text>

        <View style={styles.inputBox}>
          <TextInput
            ref={emailRef}
            style={styles.input}
            value={email}
            onChangeText={setEmail}
            placeholder="Enter email"
            placeholderTextColor="#ccc"
          />

          {email.length > 0 && (
            <TouchableOpacity onPress={clearEmail}>
              <Text style={styles.clear}>✕</Text>
            </TouchableOpacity>
          )}
        </View>

        {/* PASSWORD */}
        <Text style={styles.label}>Password</Text>

        <View style={styles.inputBox}>
          <TextInput
            ref={passwordRef}
            style={styles.input}
            value={password}
            onChangeText={setPassword}
            secureTextEntry
            placeholder="Enter password"
            placeholderTextColor="#ccc"
          />

          {password.length > 0 && (
            <TouchableOpacity onPress={clearPassword}>
              <Text style={styles.clear}>✕</Text>
            </TouchableOpacity>
          )}
        </View>

        {/* BUTTON */}
        <TouchableOpacity style={styles.button} onPress={handleLogin}>
          <Text style={styles.buttonText}>Login</Text>
        </TouchableOpacity>

      </View>

      {/* MODAL */}
      <CustomModal
        visible={modalVisible}
        message={errorMsg}
        onClose={() => setModalVisible(false)}
      />

    </View>
  );
};


export default LoginScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#121212",
    justifyContent: "center",
    paddingHorizontal: scale(20),
  },

  themeBtn: {
    position: "absolute",
    top: 50,
    right: 20,
  },

  title: {
    fontSize: moderateScale(28),
    fontWeight: "bold",
    color: "#fff",
    textAlign: "center",
  },

  subtitle: {
    fontSize: moderateScale(14),
    color: "#ddd",
    textAlign: "center",
    marginBottom: verticalScale(20),
  },

  card: {
    backgroundColor: "rgba(255,255,255,0.1)",
    padding: scale(20),
    borderRadius: scale(16),
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.2)",
  },

  label: {
    color: "#fff",
    marginBottom: 5,
  },

  inputBox: {
    flexDirection: "row",
    alignItems: "center",
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.3)",
    borderRadius: scale(10),
    paddingHorizontal: scale(12),
    marginBottom: verticalScale(15),
  },

  input: {
    flex: 1,
    height: verticalScale(50),
    color: "#fff",
  },

  clear: {
    fontSize: 18,
    color: "red",
    paddingHorizontal: 8,
  },

  button: {
    height: verticalScale(50),
    justifyContent: "center",
    alignItems: "center",
    borderRadius: scale(10),
    backgroundColor: "#4CAF50",
  },

  buttonText: {
    color: "#fff",
    fontWeight: "bold",
  },
});