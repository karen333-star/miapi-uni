// src/screens/DetalleScreen.jsx
import React, { useState, useEffect, useContext } from "react";
import { View, Text, TouchableOpacity, StyleSheet, Linking } from "react-native";
import { AppContext } from "../context/AppContext";

export default function DetalleScreen({ route, navigation }) {
  // En HomeScreen navegamos a esta pantalla con param universidad
  const universidad = route?.params?.universidad;
  const { favoritos, setFavoritos } = useContext(AppContext);

  const [esFavorito, setEsFavorito] = useState(false);

  useEffect(() => {
    if (universidad) {
      const existe = favoritos.some((f) => f.name === universidad.name);
      setEsFavorito(existe);
    }
  }, [universidad, favoritos]);

  const toggleFavorito = () => {
    if (!universidad) return;
    if (esFavorito) {
      setFavoritos((favs) => favs.filter((f) => f.name !== universidad.name));
    } else {
      setFavoritos((favs) => [...favs, universidad]);
    }
    setEsFavorito(!esFavorito);
  };

  if (!universidad) {
    return (
      <View style={styles.container}>
        <Text style={styles.mensaje}>No hay universidad seleccionada.</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <View style={styles.card}>
        <Text style={styles.nombre}>{universidad.name}</Text>

        <TouchableOpacity
          onPress={() => {
            const url = universidad.web_pages?.[0];
            if (url) Linking.openURL(url);
          }}
        >
          <Text style={styles.link}>{universidad.web_pages?.[0]}</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.favBtn} onPress={toggleFavorito}>
          <Text style={styles.favText}>
            {esFavorito ? "❤️ Quitar de favoritos" : "🤍 Agregar a favoritos"}
          </Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.volverBtn} onPress={() => navigation.goBack()}>
          <Text style={{ color: "#fff" }}>Volver</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#000", alignItems: "center", justifyContent: "center", padding: 20 },
  card: {
    backgroundColor: "#111",
    padding: 30,
    borderRadius: 14,
    width: "100%",
    maxWidth: 450,
    alignItems: "center",
    borderWidth: 1,
    borderColor: "rgba(39, 130, 221, 0.2)",
  },
  nombre: { color: "#fff", fontSize: 24, marginBottom: 12, textShadowColor: "rgba(43,226,177,0.5)" },
  link: { color: "#1ce0e3", marginBottom: 20 },
  favBtn: { backgroundColor: "#6a1aff", padding: 12, borderRadius: 8, marginBottom: 10 },
  favText: { color: "#fff", fontWeight: "bold" },
  volverBtn: { marginTop: 8, padding: 8, backgroundColor: "#333", borderRadius: 8 },
  mensaje: { color: "#fff" },
});
