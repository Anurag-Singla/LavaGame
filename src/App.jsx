import React, { useState } from 'react';
import PlayerController from './components/PlayerController';
import LevelRenderer from './components/LevelRenderer';
import { levels } from './Levels/levels';

function App() {
  const [gameState, setGameState] = useState('MENU'); // MENU, PLAYING, WON, DEAD
  const [currentLevelIndex, setCurrentLevelIndex] = useState(0);

  const startGame = () => {
    setCurrentLevelIndex(0);
    setGameState('PLAYING');
  };
  
  const resetGame = () => setGameState('PLAYING');
  
  const handleWin = () => {
    if (currentLevelIndex < levels.length - 1) {
      setGameState('WON');
    } else {
      setGameState('BEAT_GAME');
    }
  };
  
  const handleDeath = () => setGameState('DEAD');

  const nextLevel = () => {
    setCurrentLevelIndex(prev => prev + 1);
    setGameState('PLAYING');
  };

  const currentLevel = levels[currentLevelIndex];

  return (
    <div className="game-container">
      {gameState === 'MENU' && (
        <div className="status-overlay">
          <h2>Lava Runner</h2>
          <button className="start-btn" onClick={startGame}>Start Game</button>
        </div>
      )}
      {gameState === 'DEAD' && (
        <div className="status-overlay">
          <h2>You Died!</h2>
          <button className="start-btn" onClick={resetGame}>Try Again</button>
        </div>
      )}
      {gameState === 'WON' && (
        <div className="status-overlay">
          <h2>Level {currentLevelIndex + 1} Complete!</h2>
          <button className="start-btn" onClick={nextLevel}>Next Level</button>
        </div>
      )}
      {gameState === 'BEAT_GAME' && (
        <div className="status-overlay">
          <h2>You Beat The Game!</h2>
          <p style={{marginBottom: '20px', fontSize: '1.2rem', color: '#ccc'}}>Thanks for playing Lava Runner.</p>
          <button className="start-btn" onClick={() => setGameState('MENU')}>Main Menu</button>
        </div>
      )}

      {(gameState === 'PLAYING' || gameState === 'DEAD' || gameState === 'WON') && (
        <>
          <LevelRenderer level={currentLevel} />
          {gameState === 'PLAYING' && (
            <PlayerController 
              level={currentLevel} 
              onWin={handleWin} 
              onDeath={handleDeath} 
            />
          )}
        </>
      )}
    </div>
  );
}

export default App;
