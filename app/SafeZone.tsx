// app/page2.tsx
import React, { useState } from "react";
import { View, Text, TextInput, TouchableOpacity, StyleSheet } from "react-native";
import MapView, { Marker, Circle } from "react-native-maps";

export default function SafeZone() {
  const [region, setRegion] = useState({
    latitude: 24.3745,
    longitude: 88.6042,
    latitudeDelta: 0.01,
    longitudeDelta: 0.01,
  });

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Add New Safe Zone</Text>
      <TextInput placeholder="Zone Name" style={styles.input} />
      <TextInput placeholder="Radius (meters)" style={styles.input} keyboardType="numeric" />
      <TextInput placeholder="Alert Time" style={styles.input} />
      <TouchableOpacity style={styles.button}>
        <Text style={styles.buttonText}>Add Zone</Text>
      </TouchableOpacity>

      <MapView style={styles.map} region={region} onRegionChangeComplete={(r) => setRegion(r)}>
        <Marker coordinate={{ latitude: 24.3745, longitude: 88.6042 }} title="Rajshahi University" />
        <Circle center={{ latitude: 24.3745, longitude: 88.6042 }} radius={300} strokeColor="rgba(0,128,0,0.5)" fillColor="rgba(0,128,0,0.2)" />
      </MapView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16 },
  title: { fontSize: 18, fontWeight: "bold", marginBottom: 12 },
  input: { borderWidth: 1, borderColor: "#ccc", borderRadius: 6, padding: 10, marginBottom: 10 },
  button: { backgroundColor: "green", padding: 12, borderRadius: 6, alignItems: "center", marginBottom: 10 },
  buttonText: { color: "#fff", fontWeight: "bold" },
  map: { flex: 1 },
});
