import React from "react";
import { View, Text, Modal, TouchableOpacity, StyleSheet } from "react-native";

const ExitModal = ({ visible, onCancel, onExit, message }) => {
  return (
    <Modal transparent visible={visible} animationType="fade">
      <View style={styles.overlay}>
        <View style={styles.box}>

          <Text style={styles.title}>Confirm Exit</Text>

          <Text style={styles.message}>
            {message || "Do you want to exit the app?"}
          </Text>

          <View style={styles.row}>

            {/* CANCEL */}
            <TouchableOpacity
              style={styles.cancelBtn}
              onPress={onCancel}
            >
              <Text style={styles.cancelText}>Cancel</Text>
            </TouchableOpacity>

            {/* EXIT */}
            <TouchableOpacity
              style={styles.exitBtn}
              onPress={onExit}
            >
              <Text style={styles.exitText}>Exit</Text>
            </TouchableOpacity>

          </View>

        </View>
      </View>
    </Modal>
  );
};

export default ExitModal;

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.6)",
    justifyContent: "center",
    alignItems: "center",
  },

  box: {
    width: "80%",
    backgroundColor: "#fff",
    padding: 20,
    borderRadius: 12,
    elevation: 10,
  },

  title: {
    fontSize: 18,
    fontWeight: "bold",
    marginBottom: 10,
    textAlign: "center",
  },

  message: {
    fontSize: 14,
    marginBottom: 20,
    textAlign: "center",
    color: "#555",
  },

  row: {
    flexDirection: "row",
    justifyContent: "space-between",
  },

  cancelBtn: {
    flex: 1,
    backgroundColor: "#ddd",
    padding: 12,
    borderRadius: 8,
    marginRight: 10,
    alignItems: "center",
  },

  exitBtn: {
    flex: 1,
    backgroundColor: "red",
    padding: 12,
    borderRadius: 8,
    marginLeft: 10,
    alignItems: "center",
  },

  cancelText: {
    color: "#000",
    fontWeight: "600",
  },

  exitText: {
    color: "#fff",
    fontWeight: "600",
  },
});