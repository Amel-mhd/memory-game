import React, { useState, useEffect } from 'react';
import './App.css';
import Card from './components/Card';
import Button from './components/Button';
import TopBar from './components/TopBar';
import LevelCard from './components/LevelCard';

const THEMES = {
  animals: {
    label: '🐾 Animaux',
    emojis: ['🦊', '🐼', '🦁', '🐸', '🦋', '🐳', '🦄', '🐙', '🐨', '🦀', '🦚', '🐺', '🦝', '🦩'],
  },
  food: {
    label: '🍕 Nourriture',
    emojis: ['🍕', '🍣', '🍜', '🍩', '🍓', '🥑', '🌮', '🍦', '🧁', '🍔', '🥐', '🍉', '🍋', '🥝'],
  },
  sports: {
    label: '⚽ Sports',
    emojis: ['⚽', '🏀', '🎾', '🏈', '⚾', '🎱', '🏐', '🏉', '🥊', '🎿', '🏄', '🤸', '🧗', '🏇'],
  },
  faces: {
    label: '🎭 Visages',
    emojis: ['😀', '😎', '🤩', '😍', '🥳', '😱', '🤯', '😴', '🤠', '👻', '🤖', '👽', '🎃', '🥸'],
  },
};

const LEVELS = [
  { level: 1, pairs: 2, cols: 2, color: '#27ae60', label: 'Débutant' },
  { level: 2, pairs: 3, cols: 3, color: '#2ecc71', label: 'Débutant' },
  { level: 3, pairs: 4, cols: 4, color: '#f1c40f', label: 'Facile' },
  { level: 4, pairs: 6, cols: 4, color: '#f39c12', label: 'Facile' },
  { level: 5, pairs: 8, cols: 4, color: '#e67e22', label: 'Moyen' },
  { level: 6, pairs: 10, cols: 5, color: '#e74c3c', label: 'Moyen' },
  { level: 7, pairs: 12, cols: 6, color: '#c0392b', label: 'Difficile' },
  { level: 8, pairs: 14, cols: 7, color: '#8e44ad', label: 'Expert' },
];

const shuffle = (emojis) => {
  const doubled = [...emojis, ...emojis];
  return doubled.sort(() => Math.random() - 0.5).map((emoji, index) => ({
    id: index, emoji, flipped: false, matched: false,
  }));
};

const formatTime = (t) =>
  `${String(Math.floor(t / 60)).padStart(2, '0')}:${String(t % 60).padStart(2, '0')}`;

const getLevelColor = (lvl) => LEVELS[lvl - 1]?.color || '#C4A882';

function App() {
  const [screen, setScreen] = useState('home');
  const [theme, setTheme] = useState('animals');
  const [currentLevel, setCurrentLevel] = useState(1);
  const [unlockedLevel, setUnlockedLevel] = useState(
    parseInt(localStorage.getItem('unlockedLevel') || '1')
  );
  const [cards, setCards] = useState([]);
  const [selected, setSelected] = useState([]);
  const [moves, setMoves] = useState(0);
  const [time, setTime] = useState(0);
  const [running, setRunning] = useState(false);

  useEffect(() => {
    let interval;
    if (running) interval = setInterval(() => setTime((t) => t + 1), 1000);
    return () => clearInterval(interval);
  }, [running]);

  useEffect(() => {
    if (selected.length === 2) {
      const [first, second] = selected;
      if (cards[first].emoji === cards[second].emoji) {
        setCards((prev) =>
          prev.map((c) => (c.id === first || c.id === second ? { ...c, matched: true } : c))
        );
      } else {
        setTimeout(() => {
          setCards((prev) =>
            prev.map((c) => (c.id === first || c.id === second ? { ...c, flipped: false } : c))
          );
        }, 800);
      }
      setSelected([]);
      setMoves((m) => m + 1);
    }
  }, [selected]);

  useEffect(() => {
    if (cards.length > 0 && cards.every((c) => c.matched)) {
      setRunning(false);
      const nextLevel = currentLevel + 1;
      if (nextLevel <= LEVELS.length && nextLevel > unlockedLevel) {
        setUnlockedLevel(nextLevel);
        localStorage.setItem('unlockedLevel', String(nextLevel));
      }
      setTimeout(() => setScreen('win'), 400);
    }
  }, [cards]);

  const startGame = (lvl) => {
    const levelData = LEVELS[lvl - 1];
    const emojis = THEMES[theme].emojis.slice(0, levelData.pairs);
    setCurrentLevel(lvl);
    setCards(shuffle(emojis));
    setSelected([]);
    setMoves(0);
    setTime(0);
    setRunning(true);
    setScreen('game');
  };

  const handleClick = (id) => {
    if (selected.length === 2) return;
    if (cards[id].flipped || cards[id].matched) return;
    setCards((prev) => prev.map((c) => (c.id === id ? { ...c, flipped: true } : c)));
    setSelected((prev) => [...prev, id]);
  };

  const levelData = LEVELS[currentLevel - 1];
  const levelColor = getLevelColor(currentLevel);

  // ── HOME ──────────────────────────────────────────────
  if (screen === 'home') {
    return (
      <div className="screen">
        <h1 className="home__title">Memory Game</h1>
        <p className="home__subtitle">Retournez les cartes, trouvez les paires</p>

        <div className="theme-selector">
          <p className="home__section-label">Thème</p>
          <div className="theme-selector__list">
            {Object.entries(THEMES).map(([key, val]) => (
              <button
                key={key}
                className={`theme-btn ${theme === key ? 'theme-btn--active' : ''}`}
                onClick={() => setTheme(key)}
              >
                {val.label}
              </button>
            ))}
          </div>
        </div>

        <div className="levels">
          <p className="home__section-label">Choisissez un niveau</p>
          <div className="levels__grid">
            {LEVELS.map((lvl) => {
              const unlocked = lvl.level <= unlockedLevel;
              return (
                <LevelCard
                  key={lvl.level}
                  lvl={lvl}
                  unlocked={unlocked}
                  onClick={() => unlocked && startGame(lvl.level)}
                />
              );
            })}
          </div>
        </div>

        {unlockedLevel > 1 && (
          <button
            className="reset-btn"
            onClick={() => {
              setUnlockedLevel(1);
              localStorage.setItem('unlockedLevel', '1');
            }}
          >
            Réinitialiser la progression
          </button>
        )}
      </div>
    );
  }

  // ── WIN ───────────────────────────────────────────────
  if (screen === 'win') {
    const isLast = currentLevel === LEVELS.length;
    return (
      <div className="screen">
        <div className="win__icon">🎉</div>
        <h2 className="win__title">Niveau {currentLevel} terminé !</h2>
        <p className="win__stats">{moves} coups · {formatTime(time)}</p>
        <span
          className="win__badge"
          style={{
            backgroundColor: levelColor + '22',
            border: `1px solid ${levelColor}44`,
            color: levelColor,
          }}
        >
          {levelData.label}
        </span>

        <div className="win__actions">
          <Button variant="secondary" onClick={() => startGame(currentLevel)}>
            Rejouer
          </Button>
          {!isLast && (
            <Button color={getLevelColor(currentLevel + 1)} onClick={() => startGame(currentLevel + 1)}>
              Niveau {currentLevel + 1} →
            </Button>
          )}
          {isLast && (
            <p className="win__champion">🏆 Vous avez terminé tous les niveaux !</p>
          )}
          <Button variant="ghost" onClick={() => setScreen('home')}>
            Menu
          </Button>
        </div>
      </div>
    );
  }

  // ── GAME ──────────────────────────────────────────────
  const cardSize = levelData.pairs <= 4 ? 90 : levelData.pairs <= 8 ? 78 : 68;

  return (
    <div className="screen">
      <TopBar
        level={currentLevel}
        levelColor={levelColor}
        levelLabel={levelData.label}
        time={time}
        moves={moves}
        onBack={() => setScreen('home')}
      />

      <div
        className="cards-grid"
        style={{ gridTemplateColumns: `repeat(${levelData.cols}, 1fr)` }}
      >
        {cards.map((card) => (
          <Card
            key={card.id}
            card={card}
            size={cardSize}
            levelColor={levelColor}
            onClick={() => handleClick(card.id)}
          />
        ))}
      </div>

      <button className="restart-btn" onClick={() => startGame(currentLevel)}>
        Recommencer
      </button>
    </div>
  );
}

export default App;