import Cookies from "js-cookie";

//Ce module gère les opérations liées au token d'authentification, comme le stockage, la récupération et la suppression du token dans les cookies
const TOKEN_KEY = "user_token";
//Stocke le token dans les cookies avec une expiration d'un jour
export const setToken = (token) => {
  Cookies.set(TOKEN_KEY, token, { expires: 1 });
};
//Récupère le token à partir des cookies
export const getToken = () => Cookies.get(TOKEN_KEY);
//Supprime le token des cookies
export const removeToken = () => Cookies.remove(TOKEN_KEY);
