export const level1 = {
  startPos: { x: 50, y: 500 },
  platforms: [
    // Starting floor
    { id: 'p1', x: 0, y: 560, width: 200, height: 40, type: 'static' },
    // A gap, then a higher platform
    { id: 'p2', x: 280, y: 480, width: 100, height: 20, type: 'static' },
    // Another platform
    { id: 'p3', x: 450, y: 400, width: 100, height: 20, type: 'static' },
    
    // Moving platforms (moves vertically)
    { 
      id: 'm1', x: 600, y: 400, width: 80, height: 20, 
      type: 'moving', 
      range: 150, // how far it moves up and down
      speed: 100, // pixels per second
      startY: 400 
    },
    
    // Lava pit at the bottom spanning the gaps
    { id: 'l1', x: 200, y: 580, width: 600, height: 20, type: 'lava' },
    
    // The Goal at the end
    { id: 'g1', x: 700, y: 200, width: 60, height: 80, type: 'goal' }
  ]
};

export const level2 = {
  startPos: { x: 30, y: 400 },
  platforms: [
    // Lava floor covering everything
    { id: 'l1', x: 0, y: 580, width: 800, height: 20, type: 'lava' },
    
    // Starting block
    { id: 'p1', x: 0, y: 460, width: 100, height: 20, type: 'static' },
    
    // Fast moving platform
    { 
      id: 'm1', x: 200, y: 350, width: 60, height: 20, 
      type: 'moving', range: 100, speed: 200, startY: 350 
    },
    
    // Static high platform
    { id: 'p2', x: 350, y: 220, width: 50, height: 20, type: 'static' },
    // Another static low down
    { id: 'p3', x: 450, y: 450, width: 50, height: 20, type: 'static' },
    
    // Moving platform
    { 
      id: 'm2', x: 550, y: 300, width: 60, height: 20, 
      type: 'moving', range: 120, speed: 180, startY: 300 
    },

    // Goal
    { id: 'g1', x: 700, y: 140, width: 60, height: 80, type: 'goal' }
  ]
};

export const level3 = {
  startPos: { x: 20, y: 500 },
  platforms: [
    { id: 'l1', x: 0, y: 580, width: 800, height: 20, type: 'lava' },
    // Lava ceiling
    { id: 'l2', x: 0, y: 0, width: 800, height: 20, type: 'lava' },
    
    { id: 'p1', x: 0, y: 540, width: 60, height: 20, type: 'static' },
    
    // Tiny stepping stones over lava
    { id: 'p2', x: 150, y: 500, width: 30, height: 20, type: 'static' },
    { id: 'p3', x: 300, y: 540, width: 30, height: 20, type: 'static' },
    
    // Huge elevator
    { 
      id: 'm1', x: 400, y: 300, width: 50, height: 20, 
      type: 'moving', range: 220, speed: 220, startY: 300 
    },
    
    // Tiny peak
    { id: 'p4', x: 550, y: 150, width: 30, height: 20, type: 'static' },
    
    // Lava wall trap
    { id: 'l3', x: 620, y: 20, width: 20, height: 430, type: 'lava' },
    
    // Tunnel out of the trap
    { id: 'p5', x: 550, y: 500, width: 250, height: 20, type: 'static' },

    // Goal at the bottom right after the lava wall
    { id: 'g1', x: 720, y: 420, width: 60, height: 80, type: 'goal' }
  ]
};

export const levels = [level1, level2, level3];
