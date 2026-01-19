import React from 'react';

const ThreatCard = ({ threat }) => (
  <div className="threat-card">
    <h3>{threat.title}</h3>
    <p>{threat.description}</p>
    <span className="risk-score">Score de risque : {threat.riskScore}</span>
  </div>
);

export default ThreatCard;
