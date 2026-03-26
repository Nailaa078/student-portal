import React from "react";

function HomeCard({ image, title, icon, subtitle }) {
  return (
    <div className="home-card">

      <div className="card-image">
        <img src={image} alt={title} />
        <div className="card-title">
          <h3>{title}</h3>
        </div>
      </div>

      <div className="card-desc">
        <div className="card-icon">{icon}</div>
        <p className="card-para">{subtitle}</p>
      </div>

    </div>
  );
}

export default HomeCard;