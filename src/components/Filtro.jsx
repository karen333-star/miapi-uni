// src/components/Filtro.jsx
import React, { useEffect } from "react";
import { View, Text, TouchableOpacity, StyleSheet } from "react-native";

function Filtro({ tipoSeleccionado, setTipoSeleccionado, setData }) {
  useEffect(() => {
    const obtenerDatos = async () => {
      let url = 'https://universities.hipolabs.com/search?country=colombia';
      if (tipoSeleccionado && tipoSeleccionado !== 'Todos') {
        url += `&domain=${tipoSeleccionado}`;
      }
      try {
        const res = await fetch(url);
        const json = await res.json();
        setData(json);
      } catch (e) {
        console.warn("Error en fetch filtro:", e);
      }
    };

    obtenerDatos();
  }, [tipoSeleccionado, setData]);

  return (
    <View style={styles.container}>
      <TouchableOpacity onPress={() => setTipoSeleccionado('Todos')}><Text style={styles.text}>Todos</Text></TouchableOpacity>
      <TouchableOpacity onPress={() => setTipoSeleccionado('edu.co')}><Text style={styles.text}>Dominio edu.co</Text></TouchableOpacity>
      <TouchableOpacity onPress={() => setTipoSeleccionado('university')}><Text style={styles.text}>Dominio university</Text></TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flexDirection: "row", justifyContent: "space-around", marginVertical: 8 },
  text: { color: "#fff" },
});

export default Filtro;
