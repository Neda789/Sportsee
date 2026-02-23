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

  // State za kontrolu ChatBanner modala
  const [isChatModalOpen, setIsChatModalOpen] = useState(false);

  if (loading) return <p>Chargement...</p>;
  if (!user) return <p>{"Pas d'utilisateur trouvé"}</p>;

  const totalDistance =
    user.runningData?.reduce((acc, run) => acc + (run.distance || 0), 0) || 0;
  const totalDuration =
    user.runningData?.reduce((acc, run) => acc + (run.duration || 0), 0) || 0;
  const profileImageSrc =
    user.userInfos?.profilePicture || "/images/default-avatar.png";
  const weeklyRunsCount = user.runningData?.length || 0;

  return (
    <>
      <div className="dashboard">
        {/* Header */}
        <Header
          onOpenCoach={() => setIsChatModalOpen(true)}
          onCloseCoach={() => setIsChatModalOpen(false)}
        />

        {/* ChatBanner Modal */}
        <ChatBanner
          isModalOpen={isChatModalOpen}
          setIsModalOpen={setIsChatModalOpen}
        />

        <div className="profile-banner">
          <div className="profile-left">
            <div
              className="profile-avatar"
              style={{ position: "relative", width: "80px", height: "80px" }}
            >
              <Image
                src={profileImageSrc}
                alt="User"
                fill
                sizes="96px"
                priority
                className="avatar-img"
              />
            </div>
            <div>
              <h1 className="profile-title">
                {user.userInfos?.firstName}{" "}
                {user.userInfos?.lastName || "Dupont"}
              </h1>
              <p style={{ color: "#94a3b8", fontSize: "0.9rem" }}>
                Membre depuis le{" "}
                {new Date(
                  user.userInfos?.createdAt || user.userInfos?.memberSince,
                ).toLocaleDateString("fr-FR", {
                  day: "numeric",
                  month: "long",
                  year: "numeric",
                })}
              </p>
            </div>
          </div>

          <div className="card-label-wrapper">
            <p className="label">Distance totale parcourue</p>
            <div
              className="calories-card"
              style={{ minWidth: "auto", padding: "10px 20px" }}
            >
              <div className="emoji">
                <Image
                  src="/images/OUTLINE.png"
                  alt="Km"
                  width={40}
                  height={40}
                />
              </div>
              <p className="value" style={{ fontSize: "1.2rem" }}>
                {totalDistance.toFixed(0)} km
              </p>
            </div>
          </div>
        </div>

        <div className="main-column">
          <h2 className="section-title">Vos dernières performances</h2>
          <div className="charts-grid">
            <div className="km-container">
              <KilometresChart runningData={user.runningData} />
            </div>
            <div className="cardio-container">
              <CardioChart runningData={user.runningData} />
            </div>
          </div>

          <div className="weekly-section">
            <h2 className="section-title">Cette semaine</h2>
            <p style={{ color: "#94a3b8", margin: "-15px 0 20px 0" }}>
              Statistiques de vos activités
            </p>

            <div className="weekly-content-layout">
              <div className="chart-wrapper">
                <CoursesChart
                  count={weeklyRunsCount}
                  goal={user.weeklyGoal || 0}
                />
              </div>
              <div className="status-cards-wrapper">
                <StatusCard
                  label="Durée d'activité"
                  value={totalDuration}
                  unit="minutes"
                  color="#4d5dfb"
                />
                <StatusCard
                  label="Distance"
                  value={totalDistance.toFixed(1)}
                  unit="kilomètres"
                  color="#ff6b6b"
                />
              </div>
            </div>
          </div>
        </div>

        <div className="coach-section-wrapper">
          <WorkoutModal isOpen={true} token={token} />
        </div>
      </div>

      <Footer />
    </>
  );
}
