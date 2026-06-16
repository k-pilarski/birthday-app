import { useEffect, useState } from 'react';

/**
 * FloatingHearts renders a fullscreen container with faint, semi-transparent
 * SVG hearts that slowly float upwards from the bottom of the screen.
 * Uses randomized positioning, delays, speeds, and rotation angles.
 */
export default function FloatingHearts() {
  const [hearts, setHearts] = useState([]);

  useEffect(() => {
    // Generate randomized parameters for 25 floating hearts
    const heartsList = Array.from({ length: 25 }).map((_, index) => {
      const size = Math.floor(Math.random() * 24) + 16; // Random size: 16px to 40px
      const left = Math.random() * 100; // Random horizontal starting position: 0% to 100%
      const delay = Math.random() * 12; // Random animation delay: 0s to 12s
      const duration = Math.random() * 12 + 12; // Random duration: 12s to 24s
      const driftX = Math.floor(Math.random() * 80) - 40; // Random horizontal drift offset: -40px to 40px
      const rotate = Math.floor(Math.random() * 240) - 120; // Random end rotation angle: -120deg to 120deg
      const opacity = (Math.random() * 0.2 + 0.15).toFixed(2); // Random opacity: 0.15 to 0.35

      return {
        id: index,
        style: {
          '--float-left': `${left}%`,
          '--float-delay': `${delay}s`,
          '--float-duration': `${duration}s`,
          '--float-x': `${driftX}px`,
          '--float-rotate': `${rotate}deg`,
          width: `${size}px`,
          height: `${size}px`,
          opacity: opacity,
        },
      };
    });

    setHearts(heartsList);
  }, []);

  return (
    <div className="fixed inset-0 overflow-hidden pointer-events-none z-0 bg-pink-50/40">
      {hearts.map((heart) => (
        <svg
          key={heart.id}
          className="animate-floating-heart text-pink-300 fill-current"
          style={heart.style}
          viewBox="0 0 24 24"
        >
          <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
        </svg>
      ))}
    </div>
  );
}
