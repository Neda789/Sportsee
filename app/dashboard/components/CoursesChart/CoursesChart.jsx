"use client";

import React from "react";
import { PieChart, Pie, Cell, ResponsiveContainer } from "recharts";

import "./CoursesChart.css";

const CoursesChart = ({ count = 0, goal = 0 }) => {
  // Assurez-vous que les valeurs sont positives
  const completed = Math.max(count, 0);
  const remaining = Math.max(goal - completed, 0);
  // Préparez les données pour le graphique
  const dataProgress = [
    { name: "réalisées", value: completed, color: "#0020FF" },
    { name: "restants", value: remaining, color: "#B2B9FF" },
  ];
  // Gérer le cas où l'objectif est atteint ou dépassé
  return (
    <div className="courses-card">
      {/* HEADER */}
      <div className="courses-header">
        <div className="courses-title">
          <span className="courses-completed">x{completed}</span>
          <span className="courses-goal">
            {"sur objectif de "} {goal}
          </span>
        </div>
        <p className="courses-subtitle">{"Courses hebdomadaires réalisées"}</p>
      </div>

      {/* CHART */}
      <div className="courses-chart">
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie
              data={dataProgress}
              cx="50%"
              cy="50%"
              innerRadius={65}
              outerRadius={95}
              paddingAngle={0}
              dataKey="value"
              startAngle={120}
              endAngle={-240}
              stroke="none"
            >
              {dataProgress.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={entry.color} />
              ))}
            </Pie>
          </PieChart>
        </ResponsiveContainer>

        {/* Label réalisées */}
        <div className="label-completed">
          <span className="dot completed-dot"></span>
          <span>
            {completed} {"réalisées"}
          </span>
        </div>

        {/* Label restants */}
        {remaining > 0 && (
          <div className="label-remaining">
            <span className="dot remaining-dot"></span>
            <span>
              {remaining} {"restants"}
            </span>
          </div>
        )}
      </div>
    </div>
  );
};
// Export du composant
export default CoursesChart;
