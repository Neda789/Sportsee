"use client";

import { useEffect, useState } from "react";
import Header from "../dashboard/components/Header/Header";
import Footer from "../dashboard/components/Footer/Footer";
import ChatBanner from "../dashboard/components/ChatBanner/ChatBanner";
import Image from "next/image";
import "./Profil.css";

export default function ProfilePage() {
  const [user, setUser] = useState(null);
  const [isChatModalOpen, setIsChatModalOpen] = useState(false);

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

  if (!user) return <p>Chargement...</p>;

  const { userInfos, runningData } = user;
  const totalDistance = runningData?.reduce((acc, run) => acc + (run.distance || 0), 0) || 0;

  const stats = [
    {
      label: "Temps total couru",
      number: (runningData?.reduce((acc, r) => acc + (r.duration || 0), 0) / 60).toFixed(1),
      unit: " h",
    },
    {
      label: "Calories brûlées",
      number: runningData?.reduce((acc, r) => acc + (r.caloriesBurned || 0), 0) || 0,
      unit: " cal",
    },
    {
      label: "Distance totale parcourue",
      number: totalDistance.toFixed(1),
      unit: " km",
    },
    {
      label: "Nombre de jours de repos",
      number: user.weeklyGoal || 0,
      unit: " jours",
    },
    { 
      label: "Nombre de sessions", 
      number: runningData?.length || 0,
      unit: " sessions" 
    },
  ];

  const profileImageSrc = userInfos?.profilePicture || "/images/default-avatar.png";

  return (
    <>
      <div className="profile-container">
        <Header 
          onOpenCoach={() => setIsChatModalOpen(true)}
          onCloseCoach={() => setIsChatModalOpen(false)}
        />

        {isChatModalOpen && (
          <ChatBanner
            isModalOpen={isChatModalOpen}
            setIsModalOpen={setIsChatModalOpen}
          />
        )}

        <main className="main-content">
          <div className="sidebar">
            <div className="identity-card">
              <div className="profile-avatar" style={{ position: "relative", width: "80px", height: "80px" }}>
                <Image
                  src={profileImageSrc}
                  alt={userInfos?.firstName || "User"}
                  fill
                  className="avatar-img"
                />
              </div>

              <div className="identity-text">
                <h2>{userInfos?.firstName} {userInfos?.lastName}</h2>
                <p>
                  Membre depuis le{" "}
                  {new Date(userInfos?.createdAt || userInfos?.memberSince).toLocaleDateString("fr-FR", {
                    day: "numeric", month: "long", year: "numeric",
                  })}
                </p>
              </div>
            </div>

            <div className="details-card">
              <h3>Votre profil</h3>
              <div className="divider"></div>
              <ul>
                <li>Âge : {userInfos?.age}</li>
                <li>Genre : {userInfos?.gender}</li>
                <li>Taille : {userInfos?.height}</li>
                <li>Poids : {userInfos?.weight}kg</li>
              </ul>
            </div>
          </div>

          <div className="stats-section">
            <h3>Vos statistiques</h3>
            <p className="stats-date">
              depuis le{" "}
              {new Date(userInfos?.createdAt || userInfos?.memberSince).toLocaleDateString("fr-FR", {
                day: "numeric", month: "long", year: "numeric",
              })}
            </p>

            <div className="stats-grid">
              {stats.map((stat, index) => (
                <div key={index} className="stat-card">
                
                  <span className="stat-label" style={{ color: "#FFFFFF", fontSize: "20px",marginBottom: "15px" }}>
                    {stat.label}
                  </span>
                  
                  <span className="stat-value">
                    <span className="stat-number">{stat.number}</span>
                   
                    <span style={{ color: "#B6BDFC", fontSize: "16px", marginLeft: "4px" }}>
                      {stat.unit}
                    </span>
                  </span>
                </div>
              ))}
            </div>
          </div>
        </main>
      </div>

      <Footer />
    </>
  );
}