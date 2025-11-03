// src/screens/BuscarScreen.jsx
import React, { useContext, useState } from "react";
import { View, TextInput, FlatList, Text, StyleSheet } from "react-native";
import { AppContext } from "../context/AppContext";
import UniversidadCard from "../components/UniversidadCard";

export default function BuscarScreen({ navigation }) {
  const { universidades } = useContext(AppContext);
  const [busqueda, setBusqueda] = useState("");

  const filtradas = universidades.filter((u) =>
    u.nombre.toLowerCase().includes(busqueda.toLowerCase())
  );

  return (
    <View style={styles.container}>
      <TextInput
        style={styles.input}
        placeholder="Buscar universidad..."
        value={busqueda}
        onChangeText={setBusqueda}
      />
      <FlatList
        data={filtradas}
        keyExtractor={(item) => item.id.toString()}
        renderItem={({ item }) => (
          <UniversidadCard
            universidad={item}
            onPress={() => navigation.navigate("Detalle", { universidad: item })}
          />
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 10,
  },
  input: {
    borderWidth: 1,
    borderColor: "#ccc",
    borderRadius: 10,
    padding: 10,
    marginBottom: 10,
  },
});
