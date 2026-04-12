import React, { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { updatePhysics } from './PhysicsEngine';

const PlayerController = ({ level, onWin, onDeath }) => {
  const [playerState, setPlayerState] = useState({
    x: level.startPos.x,
    y: level.startPos.y,
  });

  const stateRef = useRef({
    x: level.startPos.x,
    y: level.startPos.y,
    vx: 0,
    vy: 0,
    isGrounded: false,
    timeSinceGrounded: 0
  });

  const inputsRef = useRef({
    left: false,
    right: false,
    jumpPressed: false,
    jumpHeld: false
  });

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.code === 'ArrowLeft') inputsRef.current.left = true;
      if (e.code === 'ArrowRight') inputsRef.current.right = true;
      if (e.code === 'Space' && !inputsRef.current.jumpHeld) {
        inputsRef.current.jumpPressed = true;
        inputsRef.current.jumpHeld = true;
      }
    };

    const handleKeyUp = (e) => {
      if (e.code === 'ArrowLeft') inputsRef.current.left = false;
      if (e.code === 'ArrowRight') inputsRef.current.right = false;
      if (e.code === 'Space') {
        inputsRef.current.jumpHeld = false;
        inputsRef.current.jumpPressed = false;
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    window.addEventListener('keyup', handleKeyUp);

    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      window.removeEventListener('keyup', handleKeyUp);
    };
  }, []);

  useEffect(() => {
    let animationFrameId;
    let lastTime = performance.now();

    const loop = (now) => {
      const dt = Math.min((now - lastTime) / 1000, 0.1); // Cap dt to 0.1s to prevent physics explosions on lag
      lastTime = now;
      const gameTime = now / 1000;

      const result = updatePhysics(stateRef.current, inputsRef.current, level, dt, gameTime);
      
      if (result.state === 'dead') {
        onDeath();
        return;
      } else if (result.state === 'won') {
        onWin();
        return;
      }

      stateRef.current = result.playerState;
      setPlayerState({ x: result.playerState.x, y: result.playerState.y });
      
      animationFrameId = requestAnimationFrame(loop);
    };

    animationFrameId = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(animationFrameId);
  }, [level, onDeath, onWin]);

  return (
    <motion.div
      style={{
        position: 'absolute',
        top: playerState.y,
        left: playerState.x,
        width: 30,
        height: 30,
        backgroundColor: '#fff',
        borderRadius: '4px',
        boxShadow: '0 0 10px rgba(255,255,255,0.8)',
        zIndex: 50
      }}
    />
  );
};

export default PlayerController;
