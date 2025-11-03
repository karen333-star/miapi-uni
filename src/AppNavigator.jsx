// src/AppNavigator.jsx
import React from "react";
import { createNativeStackNavigator } from "@react-navigation/native-stack";

import HomeScreen from "./screens/HomeScreen";
import DetalleScreen from "./screens/DetalleScreen";
//import FavoritosScreen from "./screens/FavoritosScreen";
import InformativaScreen from "./screens/InformativaScreen";

const Stack = createNativeStackNavigator();

export default function AppNavigator() {
  return (
    <Stack.Navigator initialRouteName="Home">
      <Stack.Screen name="Home" component={HomeScreen} options={{ title: "Home" }} />
      <Stack.Screen name="Detalle" component={DetalleScreen} options={{ title: "Detalle" }} />
      <Stack.Screen name="Favoritos" component={FavoritosScreen} options={{ title: "Favoritos" }} />
      <Stack.Screen name="Informativa" component={InformativaScreen} options={{ title: "Informativa" }} />
    </Stack.Navigator>
  );
}
