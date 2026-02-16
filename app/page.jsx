"use client";

import { useState } from "react";
import { useAuth } from "../context/AuthContext";
import Image from "next/image";
import "./globals.css";
// Page d'accueil avec formulaire de connexion
export default function Home() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const { login } = useAuth();
  // Gestion de la soumission du formulaire de connexion
  const handleSubmit = (e) => {
    e.preventDefault();
    if (username && password) {
      login(username, password);
    }
  };
  // Rendu de la page d'accueil avec le formulaire de connexion et une image
  return (
    <div className="home-container">
      <div className="home-left">
        <div className="home-logo">
          <Image src="/images/Logo.png" alt="Logo" width={32} height={32} />
        </div>

        <div className="home-form-container">
          <div className="home-form-card">
            <h1>Transformez vos stats en résultats</h1>

            <form onSubmit={handleSubmit} className="form-fields">
              <div className="form-group">
                <label>Adresse email</label>
                <input
                  type="text"
                  placeholder="exemple@email.com"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  required
                />
              </div>

              <div className="form-group">
                <label>Mot de passe</label>
                <input
                  type="password"
                  placeholder="••••••••"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                />
              </div>

              <button type="submit" className="form-submit">
                Se connecter
              </button>
            </form>
          </div>
        </div>
      </div>

      <div className="home-right">
        <Image
          src="/images/LoginImage.jpg"
          alt="Athletes running"
          className="home-image"
          width={1200}
          height={1600}
        />
      </div>
    </div>
  );
}
