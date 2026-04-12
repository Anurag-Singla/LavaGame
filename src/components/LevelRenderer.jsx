import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';

const LevelRenderer = ({ level }) => {
  // We need local state to handle moving platforms for visual representation.
  // The physics engine will also track this, but we mirror it here.
  const [time, setTime] = useState(0);

  useEffect(() => {
    let animationFrameId;

    const renderLoop = (now) => {
      setTime(now / 1000);
      animationFrameId = requestAnimationFrame(renderLoop);
    };
    
    animationFrameId = requestAnimationFrame(renderLoop);
    return () => cancelAnimationFrame(animationFrameId);
  }, []);

  return (
    <>
      {level.platforms.map((p) => {
        let currentY = p.y;
        
        if (p.type === 'moving') {
          // Simple sine wave movement for visual
          currentY = p.startY + Math.sin(time * (p.speed / p.range) * Math.PI) * p.range;
        }

        let backgroundColor = '#555';
        let zIndex = 10;
        let boxShadow = 'none';

        if (p.type === 'lava') {
          backgroundColor = '#ff2a2a';
          boxShadow = '0 0 15px #ff2a2a';
          zIndex = 5;
        } else if (p.type === 'goal') {
          backgroundColor = '#2aff55';
          boxShadow = '0 0 20px #2aff55';
        } else if (p.type === 'moving') {
          backgroundColor = '#7a7aff';
        }

        return (
          <motion.div
            key={p.id}
            style={{
              position: 'absolute',
              left: p.x,
              top: currentY,
              width: p.width,
              height: p.height,
              backgroundColor,
              boxShadow,
              zIndex,
              borderRadius: p.type === 'goal' ? '50% 50% 0 0' : '4px',
            }}
          />
        );
      })}
    </>
  );
};

export default LevelRenderer;
