import React from 'react';

const StatsPanel = ({ money, totalStrength, totalAgility }) => {
  return (
    <div className="stats">
      <h2>💰 Money: ${money}</h2>
      <h3>Total Strength: {totalStrength}</h3>
      <h3>Total Agility: {totalAgility}</h3>
    </div>
  );
};

export default StatsPanel;
