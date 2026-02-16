import { useState, useEffect } from "react";
import { mockUsers } from "../data/mockData";
import { useAuth } from "../context/AuthContext";

//Ce hook personnalisé permet de récupérer les données utilisateur à partir d'une API sécurisée ou d'utiliser des données mock en cas d'erreur ou d'absence de token
export const useUserData = () => {
  const { user: authUser } = useAuth();
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      if (authUser?.token) {
        try {
          //Essaies de récupérer les données de l'API avec le token d'authentification
          const res = await fetch("http://localhost:8000/api/user-info", {
            headers: {
              Authorization: `Bearer ${authUser.token}`,
            },
          });
          //Si la réponse n'est pas ok, lance une erreur pour utiliser les données mock
          if (!res.ok) throw new Error("API error");
          //Si la réponse est ok, parse les données et les stocke dans l'état
          const json = await res.json();
          setData(json);
        } catch (error) {
          console.warn(
            "API nije dostupan ili token nije validan, koristi mock data",
            error,
          );
          setData(mockUsers[0]); //En cas d'erreur (API non disponible ou token invalide), utilise les données mock
        }
      } else {
        //Si aucun utilisateur authentifié, utilise les données mock
        setData(mockUsers[0]);
      }
      //Indique que le chargement est terminé
      setLoading(false);
    };
    //Appelle la fonction de récupération des données à chaque changement de l'utilisateur authentifié
    fetchData();
  }, [authUser]);
  //Retourne les données utilisateur et l'état de chargement
  return { data, loading };
};
