import React from 'react';

function Card({ card, size, levelColor, onClick }) {
  const cardClass = [
    'card',
    card.flipped ? 'card--flipped' : '',
    card.matched ? 'card--matched' : '',
  ].join(' ');

  return (
    <div
      className={cardClass}
      onClick={onClick}
      style={{
        width: `${size}px`,
        height: `${size}px`,
        fontSize: size * 0.45,
        backgroundColor: card.matched || card.flipped ? undefined : levelColor,
        boxShadow: card.flipped && !card.matched ? `0 0 16px ${levelColor}44` : 'none',
      }}
    >
      {card.flipped || card.matched ? card.emoji : ''}
    </div>
  );
}

export default Card;