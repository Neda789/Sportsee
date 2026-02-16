"use client";

import React, { useState } from "react";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  ResponsiveContainer,
} from "recharts";
import "./KilometresChart.css";

const KilometresChart = ({ runningData }) => {
  const [periodOffset, setPeriodOffset] = useState(0);

  if (!runningData || runningData.length === 0) {
    return <p>Chargement des données kilomètres...</p>;
  }

  // Préparation des données
  const weeklyStats = [
    { name: "S1", km: 0 },
    { name: "S2", km: 0 },
    { name: "S3", km: 0 },
    { name: "S4", km: 0 },
  ];

  runningData.forEach((run, index) => {
    const weekIndex = index % 4;
    weeklyStats[weekIndex].km += run.distance;
  });

  const totalKm = runningData.reduce((acc, run) => acc + run.distance, 0);
  const averageKm = (totalKm / 4).toFixed(0);
  const handlePrev = () => setPeriodOffset((prev) => prev - 1);
  const handleNext = () => setPeriodOffset((prev) => prev + 1);

  const getPeriodLabel = () => {
    const today = new Date();
    const end = new Date(today);
    end.setDate(today.getDate() + periodOffset * 28);
    const start = new Date(end);
    start.setDate(end.getDate() - 28);
    const format = (date) =>
      date.toLocaleDateString("fr-FR", { day: "numeric", month: "short" }).replace(".", "");
    return `${format(start)} - ${format(end)}`;
  };

  return (
    <div className="kilometres-card">
      <div className="kilometres-header">
        <div>
          <h2 className="kilometres-average">{averageKm}km en moyenne</h2>
          <p className="kilometres-subtitle">Total des kilomètres 4 dernières semaines</p>
        </div>
        <div className="kilometres-nav">
          <button className="nav-btn" onClick={handlePrev}>{"<"}</button>
          <span className="nav-label">{getPeriodLabel()}</span>
          <button className="nav-btn" onClick={handleNext}>{">"}</button>
        </div>
      </div>

      <div className="kilometres-chart">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart
            data={weeklyStats}
            margin={{ top: 10, right: 10, left: -20, bottom: 0 }}
          >
            <CartesianGrid
              vertical={false}
              strokeDasharray="3 3"
              stroke="#f0f0f0"
            />
            <XAxis
              dataKey="name"
              axisLine={{ stroke: "#999" }}
              tickLine={false}
              tick={{ fill: "#999", fontSize: 14 }}
              dy={10}
            />
            <YAxis
              axisLine={false}
              tickLine={false}
              tick={{ fill: "#999", fontSize: 14 }}
              domain={[0, 30]}
              ticks={[0, 10, 20, 30]}
            />
            <Bar
              dataKey="km"
              fill="#B2B9FF"
              barSize={18}
              // Pour avoir l'effet "pilule" (arrondi total haut et bas)
              radius={[10, 10, 10, 10]} 
            />
          </BarChart>
        </ResponsiveContainer>
      </div>

      <div className="kilometres-legend">
        <div className="legend-dot"></div>
        <span className="legend-label">Km</span>
      </div>
    </div>
  );
};

export default KilometresChart;