import React from 'react';

function LevelCard({ lvl, unlocked, onClick }) {
  return (
    <div
      className={`level-card ${!unlocked ? 'level-card--locked' : ''}`}
      onClick={onClick}
      style={{ borderColor: unlocked ? lvl.color + '55' : 'transparent' }}
    >
      <div
        className="level-card__accent"
        style={{ backgroundColor: unlocked ? lvl.color : 'transparent' }}
      />
      <div className="level-card__icon">
        {unlocked ? lvl.level : '🔒'}
      </div>
      <div className="level-card__number">Niveau {lvl.level}</div>
      <div
        className="level-card__label"
        style={{ color: unlocked ? lvl.color : 'rgba(245,240,232,0.2)' }}
      >
        {lvl.label}
      </div>
      <div className="level-card__pairs">{lvl.pairs * 2} cartes</div>
    </div>
  );
}

export default LevelCard;