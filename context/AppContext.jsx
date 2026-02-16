"use client";

import { createContext, useContext, useState } from "react";

// Contexte global de l'application pour gérer les thèmes et les notifications
const AppContext = createContext(null);
// Fournisseur de contexte pour envelopper l'application et fournir les valeurs du contexte
export const AppProvider = ({ children }) => {
  // État pour le thème de l'application (clair ou sombre) et les notifications
  const [theme, setTheme] = useState("light");
  const [notifications, setNotifications] = useState([]);
  // Fournir les valeurs du thème et des notifications à l'ensemble de l'application
  return (
    <AppContext.Provider
      value={{ theme, setTheme, notifications, setNotifications }}
    >
      {children}
    </AppContext.Provider>
  );
};

// Hook personnalisé pour accéder au contexte de l'application
export const useApp = () => {
  const context = useContext(AppContext);
  if (!context)
    throw new Error("useApp doit être utilisé à l'intérieur d'un AppProvider");
  return context;
};
