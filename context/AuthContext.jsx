"use client";

import { createContext, useContext, useState } from "react";
import { useRouter } from "next/navigation";
import { setToken, getToken, removeToken } from "../utils/auth";
import { mockUsers } from "../data/mockData";

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  const router = useRouter();

  // Initialisation de l'état utilisateur à partir du token stocké
  const [user, setUser] = useState(() => {
    const token = getToken();

    if (token) {
      return {
        ...mockUsers[0],
        token: token,
      };
    }

    return null;
  });

  // Login fonction
  const login = (username, password) => {
    const foundUser = mockUsers.find(
      (u) => u.username === username && u.password === password,
    );
    // Gestion des identifiants invalides
    if (!foundUser) {
      alert("Identifiants invalides");
      return;
    }

    const mockToken = "mock-jwt-token";

    // Stocker le token dans le localStorage
    setToken(mockToken);

    // Mettre à jour l'état utilisateur avec les informations de l'utilisateur trouvé
    setUser({
      ...foundUser,
      token: mockToken,
    });

    // Rediriger vers le tableau de bord après une connexion réussie
    router.push("/dashboard");
  };

  // Logout fonction
  const logout = () => {
    setUser(null);
    removeToken();
    router.push("/");
  };
  // Fournir le contexte d'authentification à l'ensemble de l'application
  return (
    <AuthContext.Provider value={{ user, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

// Hook personnalisé pour accéder au contexte d'authentification
export const useAuth = () => useContext(AuthContext);
