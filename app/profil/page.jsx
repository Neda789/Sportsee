"use client";

import { useEffect, useState } from "react";
import Header from "../dashboard/components/Header/Header";
import Footer from "../dashboard/components/Footer/Footer";
import Image from "next/image";
import "./Profil.css";

// Page de profil utilisateur
export default function ProfilePage() {
  const [user, setUser] = useState(null);
  // Récupération des données utilisateur à partir de l'API
  useEffect(() => {
    fetch("/api/user", { credentials: "include" })
      .then((res) => {
        if (!res.ok) throw new Error("Not authenticated");
        return res.json();
      })
      .then((data) => {
        const actualUser = Array.isArray(data) ? data[0] : data;
        setUser(actualUser);
      })
      .catch((err) => {
        console.error("User not logged in:", err);
        setUser(null);
      });
  }, []);
  // Gestion du chargement et de l'absence de données utilisateur
  if (!user) return <p>Chargement...</p>;
  // Extraction des informations utilisateur et calcul des statistiques
  const { userInfos, runningData } = user;
  const totalDistance = runningData?.reduce(
    (acc, run) => acc + (run.distance || 0),
    0,
  );
  // Préparation des statistiques à afficher
  const stats = [
    {
      label: "Temps total couru",
      value: `${(runningData?.reduce((acc, r) => acc + (r.duration || 0), 0) / 60).toFixed(1)} h`,
    },
    {
      label: "Calories brûlées",
      value: `${runningData?.reduce((acc, r) => acc + (r.caloriesBurned || 0), 0)} cal`,
    },
    {
      label: "Distance totale parcourue",
      value: `${totalDistance.toFixed(1)} km`,
    },
    { label: "Nombre de jours de repos", value: `${user.weeklyGoal || 0} jours` },
    { label: "Nombre de sessions", value: runningData?.length || 0 },
  ];

  // fallback avatar
  const profileImageSrc = userInfos?.profilePicture
    ? userInfos.profilePicture
    : "/images/default-avatar.png";
  // Rendu de la page de profil avec les informations utilisateur et les statistiques
  return (
    <div className="profile-container">
      <Header />

      <main className="main-content">
        <div className="sidebar">
          <div className="identity-card">
            <div
              className="profile-avatar"
              style={{ position: "relative", width: "80px", height: "80px" }}
            >
              <Image
                src={profileImageSrc}
                alt={userInfos?.firstName || "User"}
                fill
                className="avatar-img"
              />
            </div>

            <div className="identity-text">
              <h2>
                {userInfos?.firstName} {userInfos?.lastName}
              </h2>
              <p>
                Membre depuis le{" "}
                {new Date(
                  userInfos?.createdAt || userInfos?.memberSince,
                ).toLocaleDateString("fr-FR", {
                  day: "numeric",
                  month: "long",
                  year: "numeric",
                })}
              </p>
            </div>
          </div>

          <div className="details-card">
            <h3>Votre profil</h3>
            <div className="divider"></div>
            <ul>
              <li>
                Âge : <strong>{userInfos?.age}</strong>
              </li>
              <li>
                Genre : <strong>{userInfos?.gender}</strong>
              </li>
              <li>
                Taille : <strong>{userInfos?.height}</strong>
              </li>
              <li>
                Poids : <strong>{userInfos?.weight}</strong>
              </li>
            </ul>
          </div>
        </div>

        <div className="stats-section">
          <h3>Vos statistiques</h3>
          <p className="stats-date">
            depuis le{" "}
            {new Date(
              userInfos?.createdAt || userInfos?.memberSince,
            ).toLocaleDateString("fr-FR", {
              day: "numeric",
              month: "long",
              year: "numeric",
            })}
          </p>

          <div className="stats-grid">
            {stats.map((stat, index) => (
              <div key={index} className="stat-card">
                <span className="stat-label">{stat.label}</span>
                <span className="stat-value">{stat.value}</span>
              </div>
            ))}
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
