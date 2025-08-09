import React from "react";
import { FaUserMd, FaBuilding, FaTrophy, FaStethoscope } from "react-icons/fa";
import "./StatsSection.css";

const StatsSection = () => {
  const stats = [
    { value: "8,500+", label: "Verified Professionals", icon: <FaUserMd /> },
    { value: "2100+", label: "Partner Facilities", icon: <FaBuilding /> },
    { value: "25,000+", label: "Successful Placements", icon: <FaTrophy /> },
    { value: "75+", label: "Medical Specialties", icon: <FaStethoscope /> },
  ];

  return (
    <section className="stats-section">
      <div className="container stats-grid">
        {stats.map((item, index) => (
          <div className="stat-card" key={index}>
            <div className="stat-icon-wrapper">{item.icon}</div>
            <h3>{item.value}</h3>
            <p>{item.label}</p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default StatsSection;