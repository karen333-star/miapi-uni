import React, { useState } from "react";
import {
  View,
  Text,
  TextInput,
  FlatList,
  TouchableOpacity,
  StyleSheet,
  ActivityIndicator,
} from "react-native";
import { Picker } from "@react-native-picker/picker";
import { useAppContext } from "../context/AppContext";

export default function HomeScreen({ navigation }) {
  // Obtenemos los datos y funciones del contexto
  const {
    pais,
    universidades,
    favoritos,
    toggleFavorito,
    cambiarPais,
  } = useAppContext();

  const [busqueda, setBusqueda] = useState("");
  const [provincia, setProvincia] = useState("");
  const [dominio, setDominio] = useState("");
  const [orden, setOrden] = useState("");
  const [cargando, setCargando] = useState(false);

  // Simular carga corta inicial
  React.useEffect(() => {
    setCargando(true);
    const t = setTimeout(() => setCargando(false), 800);
    return () => clearTimeout(t);
  }, [pais]);

  // Generar listas dinámicas
  const provincias = [
    ...new Set(universidades.map((u) => u["state-province"]).filter(Boolean)),
  ];
  const dominios = [".edu", ".net", ".com"];

  // Filtrado
  const universidadesFiltradas = universidades
    .filter(
      (u) =>
        u.name.toLowerCase().includes(busqueda.toLowerCase()) &&
        (provincia === "" || u["state-province"] === provincia) &&
        (dominio === "" ||
          (u.domains && u.domains.some((d) => d.includes(dominio))))
    )
    .sort((a, b) => {
      if (orden === "nombre") return a.name.localeCompare(b.name);
      if (orden === "pais") return a.country.localeCompare(b.country);
      return 0;
    });

  if (cargando) {
    return (
      <View style={styles.splash}>
        <ActivityIndicator size="large" color="#3bda80" />
        <Text style={{ color: "#fff", marginTop: 10 }}>Cargando...</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      {/* Navegación simple */}
      <View style={styles.nav}>
        <TouchableOpacity onPress={() => navigation.navigate("Home")}>
          <Text style={styles.navText}>Home</Text>
        </TouchableOpacity>
        <TouchableOpacity onPress={() => navigation.navigate("Favoritos")}>
          <Text style={styles.navText}>Favoritos</Text>
        </TouchableOpacity>
        <TouchableOpacity onPress={() => navigation.navigate("Informativa")}>
          <Text style={styles.navText}>Informativa</Text>
        </TouchableOpacity>
      </View>

      {/* Filtros */}
      <View style={styles.filtersRow}>
        <TextInput
          placeholder="Buscar universidad..."
          placeholderTextColor="#aaa"
          value={busqueda}
          onChangeText={setBusqueda}
          style={styles.input}
        />

        {/* Selector de país */}
        <Text style={styles.label}>País:</Text>
        <Picker
          selectedValue={pais}
          style={styles.picker}
          onValueChange={(val) => cambiarPais(val)}
        >
          <Picker.Item label="Colombia" value="Colombia" />
          <Picker.Item label="Argentina" value="Argentina" />
        </Picker>

        {/* Provincia */}
        <Text style={styles.label}>Provincia:</Text>
        <Picker
          selectedValue={provincia}
          style={styles.picker}
          onValueChange={(val) => setProvincia(val)}
        >
          <Picker.Item label="Todas las provincias" value="" />
          {provincias.map((p) => (
            <Picker.Item key={p} label={p} value={p} />
          ))}
        </Picker>

        {/* Dominio */}
        <Text style={styles.label}>Dominio:</Text>
        <Picker
          selectedValue={dominio}
          style={styles.picker}
          onValueChange={(val) => setDominio(val)}
        >
          <Picker.Item label="Todos los dominios" value="" />
          {dominios.map((d) => (
            <Picker.Item key={d} label={d} value={d} />
          ))}
        </Picker>

        {/* Orden */}
        <Text style={styles.label}>Ordenar por:</Text>
        <Picker
          selectedValue={orden}
          style={styles.picker}
          onValueChange={(v) => setOrden(v)}
        >
          <Picker.Item label="Sin ordenar" value="" />
          <Picker.Item label="Nombre" value="nombre" />
          <Picker.Item label="País" value="pais" />
        </Picker>
      </View>

      {/* Lista de universidades */}
      <FlatList
        data={universidadesFiltradas}
        keyExtractor={(item) => item.name}
        contentContainerStyle={{ paddingBottom: 40 }}
        renderItem={({ item }) => (
          <View style={styles.uniCard}>
            <TouchableOpacity
              onPress={() => navigation.navigate("Detalle", { universidad: item })}
              style={{ flex: 1 }}
            >
              <Text style={styles.nombreUni}>
                {item.name} — <Text style={styles.pais}>{item.country}</Text>
                {item["state-province"] ? ` — ${item["state-province"]}` : ""}
              </Text>
            </TouchableOpacity>

            <TouchableOpacity
              onPress={() => toggleFavorito(item)}
              style={styles.favBtn}
            >
              <Text style={{ fontSize: 18 }}>
                {favoritos.some((f) => f.name === item.name) ? "❤️" : "🤍"}
              </Text>
            </TouchableOpacity>
          </View>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  splash: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.6)",
    alignItems: "center",
    justifyContent: "center",
  },
  container: { flex: 1, padding: 12, backgroundColor: "#000" },
  nav: { flexDirection: "row", justifyContent: "space-around", marginBottom: 10 },
  navText: { color: "#fff" },
  filtersRow: { marginBottom: 10 },
  label: { color: "#fff", marginTop: 8 },
  input: {
    backgroundColor: "#112B4A",
    borderColor: "#3bda80",
    borderWidth: 1,
    padding: 8,
    borderRadius: 6,
    color: "#03f44f",
    marginBottom: 8,
  },
  picker: {
    color: "#fff",
    backgroundColor: "#222",
    marginBottom: 8,
  },
  uniCard: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#0d0808",
    borderRadius: 16,
    padding: 14,
    marginBottom: 12,
    borderColor: "#6a1aff",
    borderWidth: 2,
  },
  nombreUni: {
    color: "#f8f8f8",
    fontWeight: "700",
    paddingRight: 8,
  },
  pais: { fontStyle: "italic", color: "#ddd" },
  favBtn: {
    marginLeft: 10,
    width: 40,
    height: 40,
    borderRadius: 20,
    alignItems: "center",
    justifyContent: "center",
  },
});
