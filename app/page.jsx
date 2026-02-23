"use client";

import { useState } from "react";
import { useAuth } from "../context/AuthContext";
import Image from "next/image";
import "./globals.css";

export default function LoginPage() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const { login } = useAuth();

  const handleSubmit = (e) => {
    e.preventDefault();
    if (username && password) {
      login(username, password);
    }
  };

  return (
    <div className="home-container">
      <div className="home-left">
        <div className="home-logo">
          <Image src="/images/Logo.png" alt="Logo" width={157} height={30} />
        </div>

        <div className="home-form-container">
          <div className="home-form-card">
            <h1>Transformez vos stats en résultats</h1>
            <p>Se connecter</p>
            <form onSubmit={handleSubmit} className="form-fields">
              <div className="form-group">
                <label>Adresse email</label>
                <input
                  type="text"
                  placeholder=""
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  required
                />
              </div>

              <div className="form-group">
                <label>Mot de passe</label>
                <input
                  type="password"
                  placeholder=""
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                />
              </div>

              <button type="submit" className="form-submit">
                Se connecter
              </button>

              {/* Link za zaboravljenu lozinku ispod dugmeta */}
              <div
                className="forgot-password"
                style={{ marginTop: "10px", textAlign: "start" }}
              >
                <a href="/forgot-password">Mot de passe oublié ?</a>
              </div>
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
        {/* AJOUT DE LA BULLE ICI */}
  <div className="floating-text-bubble">
    Analysez vos performances en un clin d’œil, <br />
    suivez vos progrès et atteignez vos objectifs.
  </div>
      </div>
    </div>
  );
}
