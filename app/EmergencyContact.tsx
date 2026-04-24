// app/page3.tsx
import React from "react";
import { View, Text, TextInput, TouchableOpacity, StyleSheet } from "react-native";

export default function EmergencyContact() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Add Emergency Contact</Text>
      <TextInput placeholder="Contact Name" style={styles.input} />
      <TextInput placeholder="Phone Number" style={styles.input} keyboardType="phone-pad" />
      <TextInput placeholder="Relationship" style={styles.input} />
      <TouchableOpacity style={styles.button}>
        <Text style={styles.buttonText}>Add Contact</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16 },
  title: { fontSize: 18, fontWeight: "bold", marginBottom: 12 },
  input: { borderWidth: 1, borderColor: "#ccc", borderRadius: 6, padding: 10, marginBottom: 10 },
  button: { backgroundColor: "red", padding: 12, borderRadius: 6, alignItems: "center" },
  buttonText: { color: "#fff", fontWeight: "bold" },
});
