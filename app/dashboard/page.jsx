"use client";

import React, { useState } from "react"; 
import Image from "next/image";
import { useUserData } from "../../hooks/useUserData";
import Header from "./components/Header/Header";
import Footer from "./components/Footer/Footer";
import KilometresChart from "./components/KilometresChart/KilometresChart";
import CardioChart from "./components/CardioChart/CardioChart";
import CoursesChart from "./components/CoursesChart/CoursesChart";
import ChatBanner from "./components/ChatBanner/ChatBanner";
import StatusCard from "./components/StatusCard/StatusCard";
import WorkoutModal from "./components/WorkoutSection/WorkoutSection";
import { useAuth } from "../../context/AuthContext";

import "./dashboard.css";

export default function DashboardPage() {
  const { data: user, loading } = useUserData();
  const { token } = useAuth(); 
  
  // État pour contrôler l'affichage de la section Coach
  const [isCoachOpen, setIsCoachOpen] = useState(false);

  if (loading) return <p>Chargement...</p>;
  if (!user) return <p>{"Pas d'utilisateur trouvé"}</p>;

  const totalDistance = user.runningData?.reduce((acc, run) => acc + (run.distance || 0), 0) || 0;
  const totalDuration = user.runningData?.reduce((acc, run) => acc + (run.duration || 0), 0) || 0;
  const profileImageSrc = user.userInfos?.profilePicture || "/images/default-avatar.png";

  return (
    <div className="dashboard">
      {/* On passe la fonction d'ouverture au Header */}
      <Header onOpenCoach={() => setIsCoachOpen(true)} />
      
      <ChatBanner />
      
      <div className="profile-banner">
        <div className="profile-left">
          <div className="profile-avatar" style={{ position: "relative", width: "80px", height: "80px" }}>
            <Image src={profileImageSrc} alt="User" fill sizes="96px" priority className="avatar-img" />
          </div>
          <div>
            <h1 className="profile-title">
              Bonjour <span>{user.userInfos?.firstName || "User"}</span>
            </h1>
          </div>
        </div>
        <p className="label">Distance totale parcourue</p>
        <div className="calories-card">
          <div className="emoji">
            <Image src="/images/OUTLINE.png" alt="Km" width={32} height={32} />
          </div>
          <p className="value">{totalDistance.toFixed(1)} km</p>
        </div>
      </div>

      <div className="main-column">
        <h2 className="section-title">Analyses de performance</h2>
        <div className="charts-grid">
          <KilometresChart runningData={user.runningData} />
          <CardioChart runningData={user.runningData} />
        </div>

        <div className="weekly-section">
          <h2 className="section-title">Cette semaine</h2>
          <div className="weekly-content-layout">
            <div className="chart-wrapper">
              <CoursesChart count={user.runningData?.length || 0} goal={user.weeklyGoal || 0} />
            </div>
            <div className="stats-cards-wrapper">
              <StatusCard label="Durée d'activité" value={totalDuration} unit="minutes" color="#4d5dfb" />
              <StatusCard label="Distance" value={totalDistance.toFixed(1)} unit="kilomètres" color="#ff6b6b" />
            </div>
          </div>
        </div>
      </div>

      {/* Rendu conditionnel : La section n'apparaît que si on clique sur Coach AI */}
      {isCoachOpen && (
        <div className="coach-section-wrapper">
          <WorkoutModal 
            isOpen={isCoachOpen} 
            onClose={() => setIsCoachOpen(false)} 
            token={token}
          />
        </div>
      )}

      <Footer />
    </div>
  );
}