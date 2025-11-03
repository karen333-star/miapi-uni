// src/screens/FavoritosScreen.jsx
import React, { useContext } from "react";
import { View, Text, FlatList, TouchableOpacity, StyleSheet } from "react-native";
import { AppContext } from "../context/AppContext";

export default function FavoritosScreen({ navigation }) {
  const { favoritos, setFavoritos } = useContext(AppContext);

  const quitarFavorito = (uni) => {
    setFavoritos((favs) => favs.filter((f) => f.name !== uni.name));
  };

  const mostrarDetalle = (uni) => {
    navigation.navigate("Detalle", { universidad: uni });
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Favoritos</Text>
      <FlatList
        data={favoritos}
        keyExtractor={(item) => item.name}
        renderItem={({ item }) => (
          <View style={styles.item}>
            <TouchableOpacity onPress={() => mostrarDetalle(item)} style={{ flex: 1 }}>
              <Text style={styles.nombre}>{item.name}</Text>
            </TouchableOpacity>
            <TouchableOpacity onPress={() => quitarFavorito(item)} style={styles.btnQuitar}>
              <Text style={{ color: "#fff" }}>Quitar</Text>
            </TouchableOpacity>
          </View>
        )}
        ListEmptyComponent={<Text style={styles.empty}>No hay favoritos aún.</Text>}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 18, backgroundColor: "#fff" },
  title: { fontSize: 22, fontWeight: "700", marginBottom: 12 },
  item: {
    backgroundColor: "#25ACFA",
    marginVertical: 8,
    padding: 12,
    borderRadius: 8,
    flexDirection: "row",
    alignItems: "center",
  },
  nombre: { color: "#fff", fontWeight: "700" },
  btnQuitar: { backgroundColor: "#B125FA", padding: 8, borderRadius: 8 },
  empty: { textAlign: "center", marginTop: 30, color: "gray" },
});
