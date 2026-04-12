export const checkCollision = (rect1, rect2) => {
  return (
    rect1.x < rect2.x + rect2.width &&
    rect1.x + rect1.width > rect2.x &&
    rect1.y < rect2.y + rect2.height &&
    rect1.y + rect1.height > rect2.y
  );
};

export const getMovingPlatformY = (platform, time) => {
  if (platform.type !== 'moving') return platform.y;
  return platform.startY + Math.sin(time * (platform.speed / platform.range) * Math.PI) * platform.range;
};

export const updatePhysics = (playerState, inputs, level, dt, time) => {
  let { x, y, vx, vy, isGrounded, timeSinceGrounded } = playerState;
  
  const GRAVITY = 1500;
  const JUMP_VELOCITY = -600;
  const MOVE_SPEED = 300;
  const ACCELERATION = 2000;
  const FRICTION = 1500;
  const MAX_FALL_SPEED = 800;

  // Horizontal Movement
  if (inputs.left) {
    vx -= ACCELERATION * dt;
  } else if (inputs.right) {
    vx += ACCELERATION * dt;
  } else {
    // Apply friction
    if (vx > 0) {
      vx -= FRICTION * dt;
      if (vx < 0) vx = 0;
    } else if (vx < 0) {
      vx += FRICTION * dt;
      if (vx > 0) vx = 0;
    }
  }

  // Clamp horizontal speed
  if (vx > MOVE_SPEED) vx = MOVE_SPEED;
  if (vx < -MOVE_SPEED) vx = -MOVE_SPEED;

  // Coyote Time
  if (isGrounded) {
    timeSinceGrounded = 0;
  } else {
    timeSinceGrounded += dt;
  }

  // Jumping
  if (inputs.jumpPressed && timeSinceGrounded < 0.15) { // 150ms coyote time
    vy = JUMP_VELOCITY;
    isGrounded = false;
    timeSinceGrounded = 1; // Prevent double jump
    inputs.jumpPressed = false; // consume jump
  }

  // Variable Jump Height (release early to fall faster)
  if (!inputs.jumpHeld && vy < 0) {
    vy *= 0.5; // instantly cut velocity
  }

  // Apply Gravity
  vy += GRAVITY * dt;
  if (vy > MAX_FALL_SPEED) vy = MAX_FALL_SPEED;

  // Next positions
  let nextX = x + vx * dt;
  let nextY = y + vy * dt;

  // Player Rect for collision
  const playerWidth = 30;
  const playerHeight = 30;

  let newGrounded = false;
  let standingOnPlatform = null;

  // Define player rect for Y axis movement first to snap to floors before checking walls
  let rectY = { x: x, y: nextY, width: playerWidth, height: playerHeight };

  for (const p of level.platforms) {
    let pY = p.type === 'moving' ? getMovingPlatformY(p, time) : p.y;
    let prevPY = p.type === 'moving' ? getMovingPlatformY(p, time - dt) : p.y;
    let pRect = { x: p.x, y: pY, width: p.width, height: p.height };

    if (checkCollision(rectY, pRect)) {
      if (p.type === 'lava') return { state: 'dead' };
      if (p.type === 'goal') return { state: 'won' };

      // Determine collision direction based on previous frame's positions
      const wasAbove = (y + playerHeight) <= prevPY + 0.1;
      const wasBelow = y >= (prevPY + p.height) - 0.1;

      if (wasAbove) {
        // Floor collision
        nextY = pY - playerHeight;
        vy = p.type === 'moving' ? (pY - prevPY) / dt : 0; // Inherit downward velocity if moving
        newGrounded = true;
        standingOnPlatform = p;
      } else if (wasBelow) {
        // Hitting head
        nextY = pY + p.height;
        vy = 0;
      }
    }
  }

  // Define player rect for X axis movement
  // We use nextY, and shrink it by a tiny amount (0.1px) vertically
  // so that standing perfectly on a floor (where nextY + height === pY) doesn't trigger a wall collision!
  let rectX = { x: nextX, y: nextY + 0.1, width: playerWidth, height: playerHeight - 0.2 };
  
  for (const p of level.platforms) {
    let pY = p.type === 'moving' ? getMovingPlatformY(p, time) : p.y;
    let pRect = { x: p.x, y: pY, width: p.width, height: p.height };
    
    if (checkCollision(rectX, pRect)) {
      if (p.type === 'lava') return { state: 'dead' };
      if (p.type === 'goal') return { state: 'won' };
      
      // Stop horizontal movement
      if (vx > 0) {
        nextX = p.x - playerWidth;
      } else if (vx < 0) {
        nextX = p.x + p.width;
      }
      vx = 0;
    }
  }

  // Keep inside bounds
  if (nextX < 0) { nextX = 0; vx = 0; }
  if (nextX > 800 - playerWidth) { nextX = 800 - playerWidth; vx = 0; }
  if (nextY > 600) return { state: 'dead' }; // Fell out of bounds

  return {
    state: 'playing',
    playerState: {
      x: nextX,
      y: nextY,
      vx,
      vy,
      isGrounded: newGrounded,
      timeSinceGrounded: newGrounded ? 0 : timeSinceGrounded
    }
  };
};
