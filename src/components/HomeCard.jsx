import React from "react";

function HomeCard({ icon: Icon, value, title, subtitle, bgColor, iconColor }) {
  return (
    <div className="stat-card-container">
    <div className="stat-card">
      <div className="icon-box" style={{ backgroundColor: bgColor }}>
        <Icon size={22} color={iconColor} />
      </div>

      <div className="stat-content">
        {/* <h2>{value}</h2> */}
        <p className="stat-title">{title}</p>
        <span className="stat-subtitle">{subtitle}</span>
      </div>
    </div>
    </div>
  );
}

export default HomeCard;