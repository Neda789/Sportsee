import React from "react";
import "./StatusCard.css";

// Composant StatusCard pour afficher une statistique clé
const StatusCard = ({ label, value, unit, color }) => {
  return (
    <div className="status-card">
      <p className="status-label">{label}</p>

      <div className="status-content">
        <span className="status-value" style={{ color: color }}>
          {value}
        </span>

        <span className="status-unit" style={{ color: color }}>
          {unit}
        </span>
      </div>
    </div>
  );
};
// Exportation du composant StatusCard
export default StatusCard;
