import React from 'react';

const FighterCard = ({ fighter, onAction, actionLabel }) => {
  return (
    <li className="fighter-card">
      <img src={fighter.img} alt={fighter.name} width="100" />
      <h3>{fighter.name}</h3>
      <p>Price: ${fighter.price}</p>
      <p>Strength: {fighter.strength}</p>
      <p>Agility: {fighter.agility}</p>
      <button onClick={() => onAction(fighter)}>{actionLabel}</button>
    </li>
  );
};

export default FighterCard;
