import React from 'react';
import FighterCard from './FighterCard.jsx';

const FighterList = ({ fighters, onAction, actionLabel }) => {
  return (
    <ul className="fighter-list">
      {fighters.map((fighter) => (
        <FighterCard
          key={fighter.id}
          fighter={fighter}
          onAction={onAction}
          actionLabel={actionLabel}
        />
      ))}
    </ul>
  );
};

export default FighterList;
