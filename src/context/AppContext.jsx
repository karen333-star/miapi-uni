// src/context/contexto.js
import React, { createContext, useState, useContext } from "react";

// Importamos los datos locales
import colombiaData from "../data/colombia.json";
import argentinaData from "../data/argentina.json";

// Crear contexto
const AppContext = createContext();

export const AppProvider = ({ children }) => {
  const [pais, setPais] = useState("Colombia");
  const [universidades, setUniversidades] = useState(colombiaData);
  const [favoritos, setFavoritos] = useState([]);

  // Cambiar país dinámicamente
  const cambiarPais = (nuevoPais) => {
    setPais(nuevoPais);
    if (nuevoPais === "Colombia") setUniversidades(colombiaData);
    else setUniversidades(argentinaData);
  };

  // Agregar o quitar de favoritos
  const toggleFavorito = (uni) => {
    const existe = favoritos.find((f) => f.name === uni.name);
    if (existe) setFavoritos(favoritos.filter((f) => f.name !== uni.name));
    else setFavoritos([...favoritos, uni]);
  };

  return (
    <AppContext.Provider
      value={{
        pais,
        universidades,
        favoritos,
        cambiarPais,
        toggleFavorito,
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

// Hook personalizado
export const useAppContext = () => useContext(AppContext);
