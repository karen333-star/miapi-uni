// src/screens/InformativaScreen.jsx
import React from "react";
import { View, Text, StyleSheet, ScrollView, Linking, TouchableOpacity } from "react-native";

export default function InformativaScreen() {
  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.h2}>Universidades de Colombia y Argentina</Text>
      <Text style={styles.p}>
        Esta aplicación muestra universidades de Colombia y Argentina usando los JSON locales basados en la API Hipolabs.
      </Text>

      <TouchableOpacity onPress={() => Linking.openURL("http://universities.hipolabs.com/search?country=colombia")}>
        <Text style={styles.link}>Ver API Hipolabs (web)</Text>
      </TouchableOpacity>

      <Text style={styles.p}>Puedes buscar, filtrar, ver detalles y guardar tus universidades favoritas.</Text>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { padding: 20, backgroundColor: "#000" },
  h2: { color: "#fbfbfb", fontSize: 20, fontWeight: "700", marginBottom: 12 },
  p: { color: "#fbfbfb", marginBottom: 10, lineHeight: 20 },
  link: { color: "#1ce0e3", textDecorationLine: "underline", marginBottom: 12 },
});
