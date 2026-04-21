import React from 'react';

function TopBar({ level, levelColor, levelLabel, time, moves, onBack }) {
  const formatTime = (t) =>
    `${String(Math.floor(t / 60)).padStart(2, '0')}:${String(t % 60).padStart(2, '0')}`;

  return (
    <div className="topbar">
      <button className="topbar__back" onClick={onBack}>←</button>
      <div className="topbar__divider" />
      <span
        className="topbar__badge"
        style={{
          backgroundColor: levelColor + '22',
          color: levelColor,
        }}
      >
        Niveau {level}
      </span>
      <span className="topbar__stat">⏱ {formatTime(time)}</span>
      <span className="topbar__stat">🎯 {moves}</span>
    </div>
  );
}

export default TopBar;