// app/page4.tsx
import React from "react";
import { View, Text, TextInput, TouchableOpacity, StyleSheet } from "react-native";

export default function AddGuardian() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Add Guardian</Text>
      <TextInput placeholder="Parent Name" style={styles.input} />
      <TextInput placeholder="Parent Phone Number" style={styles.input} keyboardType="phone-pad" />
      <TouchableOpacity style={[styles.button, { backgroundColor: "blue" }]}>
        <Text style={styles.buttonText}>Choose From Contacts</Text>
      </TouchableOpacity>
      <TouchableOpacity style={[styles.button, { backgroundColor: "cyan", marginTop: 10 }]}>
        <Text style={styles.buttonText}>Send Guardian Request</Text>
      </TouchableOpacity>
      <Text style={styles.status}>Status: Waiting for approval</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16 },
  title: { fontSize: 18, fontWeight: "bold", marginBottom: 12 },
  input: { borderWidth: 1, borderColor: "#ccc", borderRadius: 6, padding: 10, marginBottom: 10 },
  button: { padding: 12, borderRadius: 6, alignItems: "center" },
  buttonText: { color: "#fff", fontWeight: "bold" },
  status: { color: "#666", marginTop: 12 },
});
