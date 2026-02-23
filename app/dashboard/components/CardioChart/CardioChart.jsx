"use client";

import React, { useState } from "react";
import {
  ComposedChart,
  Bar,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
} from "recharts";
import "./CardioChart.css";

const DAYS = ["Lun", "Mar", "Mer", "Jeu", "Ven", "Sam", "Dim"];

const CardioChart = ({ runningData }) => {
  const [periodOffset, setPeriodOffset] = useState(0);
  const [hoveredIndex, setHoveredIndex] = useState(null); // Gère le survol

  if (!runningData || runningData.length === 0) {
    return <p>Chargement des données cardio...</p>;
  }

  const sortedData = [...runningData].sort(
    (a, b) => new Date(a.date) - new Date(b.date),
  );

  const endIndex = sortedData.length + periodOffset * 7;
  const startIndex = Math.max(0, endIndex - 7);
  const weekData = sortedData.slice(startIndex, endIndex);

  const chartData = weekData.map((day, index) => ({
    name: DAYS[index] || "",
    min: day.heartRate?.min || 0,
    max: day.heartRate?.max || 0,
    average: day.heartRate?.average || 0,
  }));

  const averageBpm = Math.round(
    weekData.reduce((acc, d) => acc + (d.heartRate?.average || 0), 0) /
      (weekData.length || 1),
  );

  const handlePrev = () => setPeriodOffset((p) => p - 1);
  const handleNext = () => setPeriodOffset((p) => p + 1);

  const getPeriodLabel = () => {
    if (!weekData.length) return "";
    const format = (d) =>
      new Date(d)
        .toLocaleDateString("fr-FR", {
          day: "numeric",
          month: "short",
        })
        .replace(".", "");
    return `${format(weekData[0].date)} - ${format(weekData[weekData.length - 1].date)}`;
  };

  return (
    <div className="cardio-card">
      <div className="cardio-header">
        <div>
          <h2 className="cardio-value">{averageBpm} BPM</h2>
          <p className="cardio-subtitle">Fréquence cardiaque moyenne</p>
        </div>
        <div className="cardio-nav">
          <button className="nav-btn" onClick={handlePrev}>
            {"<"}
          </button>
          <span className="nav-label">{getPeriodLabel()}</span>
          <button className="nav-btn" onClick={handleNext}>
            {">"}
          </button>
        </div>
      </div>

      <div className="cardio-chart">
        <ResponsiveContainer width="100%" height="100%">
          <ComposedChart
            data={chartData}
            margin={{ top: 10, right: 10, left: -20, bottom: 0 }}
            barGap={8}
            onMouseMove={(state) => {
              if (state && state.activeTooltipIndex !== undefined) {
                setHoveredIndex(state.activeTooltipIndex);
              }
            }}
            onMouseLeave={() => setHoveredIndex(null)}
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
              domain={[130, 187]}
              ticks={[130, 145, 160, 187]}
              tickLine={false}
              axisLine={{ stroke: "#999" }}
              tick={{ fill: "#999", fontSize: 14 }}
            />

            {/* Tooltip pour activer la détection du hover sans afficher de bulle */}
            <Tooltip cursor={false} content={() => null} />

            {/* Barre MIN (Claire) */}
            <Bar
              dataKey="min"
              fill="#F5C7C1"
              barSize={12}
              radius={[10, 10, 10, 10]}
            />
            {/* Barre MAX (Rouge) */}
            <Bar
              dataKey="max"
              fill="#D6452E"
              barSize={12}
              radius={[10, 10, 10, 10]}
            />

            <Line
              type="monotone"
              dataKey="average"
              // Change la couleur au survol
              stroke={hoveredIndex !== null ? "#2F54EB" : "#EBEFFF"}
              strokeWidth={2.5}
              dot={{ 
                r: 4, 
                fill: hoveredIndex !== null ? "#2F54EB" : "#EBEFFF", 
                strokeWidth: 0 
              }}
              activeDot={{ r: 6, fill: "#2F54EB", stroke: "#fff", strokeWidth: 2 }}
              isAnimationActive={false}
            />
          </ComposedChart>
        </ResponsiveContainer>
      </div>

      <div className="cardio-legend">
        <div className="legend-item">
          <div
            className="legend-dot"
            style={{ backgroundColor: "#F5C7C1" }}
          ></div>
          <span className="legend-label">Min</span>
        </div>
        <div className="legend-item">
          <div
            className="legend-dot"
            style={{ backgroundColor: "#D6452E" }}
          ></div>
          <span className="legend-label">Max BPM</span>
        </div>
        <div className="legend-item">
          <div
            className="legend-dot"
            style={{ backgroundColor: "#2F54EB" }}
          ></div>
          <span className="legend-label">Max BPM</span>
        </div>
      </div>
    </div>
  );
};

export default CardioChart;