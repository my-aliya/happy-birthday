import confetti from 'canvas-confetti';

const PALETTE = ['#f7b7c8', '#e6d7fc', '#e8c2aa', '#fff5eb', '#e7789d', '#c58f65'];

export function fireGiftBurst() {
  const origin = { x: 0.5, y: 0.52 };
  confetti({
    particleCount: 70,
    spread: 95,
    startVelocity: 42,
    origin,
    colors: PALETTE,
    ticks: 220,
    gravity: 0.78,
    scalar: 1.05,
  });

  window.setTimeout(() => {
    confetti({
      particleCount: 42,
      angle: 60,
      spread: 62,
      origin: { x: 0.15, y: 0.65 },
      colors: PALETTE,
      ticks: 200,
    });
    confetti({
      particleCount: 42,
      angle: 120,
      spread: 62,
      origin: { x: 0.85, y: 0.65 },
      colors: PALETTE,
      ticks: 200,
    });
  }, 240);
}

export function fireGentleCelebration() {
  confetti({
    particleCount: 48,
    spread: 110,
    origin: { x: 0.5, y: 0.35 },
    colors: PALETTE,
    ticks: 240,
    gravity: 0.65,
    scalar: 0.95,
  });
}

export function fireGrandCelebration() {
  const duration = 2600;
  const end = Date.now() + duration;

  const frame = () => {
    confetti({
      particleCount: 5,
      angle: 60,
      spread: 55,
      origin: { x: 0, y: 0.75 },
      colors: PALETTE,
      ticks: 220,
    });
    confetti({
      particleCount: 5,
      angle: 120,
      spread: 55,
      origin: { x: 1, y: 0.75 },
      colors: PALETTE,
      ticks: 220,
    });

    if (Date.now() < end) {
      window.requestAnimationFrame(frame);
    }
  };

  confetti({
    particleCount: 95,
    spread: 130,
    startVelocity: 40,
    origin: { x: 0.5, y: 0.55 },
    colors: PALETTE,
    ticks: 260,
  });
  frame();
}
