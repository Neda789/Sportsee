"use client";

import React, { useState } from "react";
import {
  BarChart,
  Bar,
  Cell, // Importé pour gérer les couleurs individuelles
  XAxis,
  YAxis,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
} from "recharts";
import "./KilometresChart.css";

const KilometresChart = ({ runningData }) => {
  const [periodOffset, setPeriodOffset] = useState(0);
  const [hoveredIndex, setHoveredIndex] = useState(null); // État pour le hover

  if (!runningData || runningData.length === 0) {
    return <p>Chargement des données kilomètres...</p>;
  }

  const itemsPerPage = 4;

  // SORTIRANJE PO DATUMU
  const sortedData = [...runningData].sort(
    (a, b) => new Date(a.date) - new Date(b.date),
  );

  const endIndex = sortedData.length + periodOffset * itemsPerPage;
  const startIndex = Math.max(0, endIndex - itemsPerPage);
  const currentPeriodData = sortedData.slice(startIndex, endIndex);

  const weeklyStats = [
    { name: "S1", km: 0 },
    { name: "S2", km: 0 },
    { name: "S3", km: 0 },
    { name: "S4", km: 0 },
  ];

  currentPeriodData.forEach((run, index) => {
    if (weeklyStats[index]) {
      weeklyStats[index].km = run.distance;
    }
  });

  const totalKm = currentPeriodData.reduce(
    (acc, run) => acc + (run.distance || 0),
    0,
  );

  const averageKm = Math.round(totalKm / (currentPeriodData.length || 1));

  const handlePrev = () => setPeriodOffset((p) => p - 1);
  const handleNext = () => setPeriodOffset((p) => p + 1);

  const formatDate = (d) =>
    new Date(d)
      .toLocaleDateString("fr-FR", {
        day: "2-digit",
        month: "2-digit",
      })
      .replace(".", "");

  const getPeriodLabel = () => {
    if (!currentPeriodData.length) return "";
    return `${formatDate(currentPeriodData[0].date)} - ${formatDate(
      currentPeriodData[currentPeriodData.length - 1].date,
    )}`;
  };

  // Custom tooltip pour afficher la date et les kilomètres
  const CustomTooltip = ({ active, payload }) => {
    if (active && payload && payload.length) {
      const value = payload[0].value;

      return (
        <div className="custom-tooltip">
          <p className="tooltip-date">{getPeriodLabel()}</p>
          <p className="tooltip-value">{value} km</p>
        </div>
      );
    }

    return null;
  };

  return (
    <div className="kilometres-card">
      <div className="kilometres-header">
        <div>
          <h2 className="kilometres-average">{averageKm}km en moyenne</h2>
          <p className="kilometres-subtitle">
            Total des kilomètres 4 dernières semaines
          </p>
        </div>

        <div className="kilometres-nav">
          <button className="nav-btn" onClick={handlePrev}>
            {"<"}
          </button>

          <span className="nav-label">{getPeriodLabel()}</span>

          <button className="nav-btn" onClick={handleNext}>
            {">"}
          </button>
        </div>
      </div>

      <div className="kilometres-chart">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart
            data={weeklyStats}
            margin={{ top: 10, right: 10, left: -20, bottom: 0 }}
            onMouseLeave={() => setHoveredIndex(null)} // Reset au départ de la souris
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

            <Tooltip content={<CustomTooltip />} cursor={false} />

            <Bar
              dataKey="km"
              barSize={18}
              radius={[10, 10, 10, 10]}
            >
              {weeklyStats.map((entry, index) => (
                <Cell
                  key={`cell-${index}`}
                  cursor="pointer"
                  fill={index === hoveredIndex ? "#0B23F4" : "#B6BDFC"}
                  onMouseEnter={() => setHoveredIndex(index)}
                  onMouseLeave={() => setHoveredIndex(null)}
                />
              ))}
            </Bar>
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