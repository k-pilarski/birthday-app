import { useEffect } from 'react';
import confetti from 'canvas-confetti';
import { Gift, Heart } from 'lucide-react';

/**
 * SuccessScreen celebrates the completion of the surprise flow by launching confetti.
 */
export default function SuccessScreen() {
  useEffect(() => {
    // Immediate confetti burst
    confetti({
      particleCount: 180,
      spread: 100,
      origin: { y: 0.55 },
      colors: ['#FF69B4', '#FF1493', '#FFC0CB', '#FFB6C1', '#FF4500']
    });

    // Multi-burst confetti for 5 seconds to build excitement
    const duration = 5 * 1000;
    const animationEnd = Date.now() + duration;
    const defaults = { startVelocity: 25, spread: 360, ticks: 80, zIndex: 999 };

    const randomInRange = (min, max) => Math.random() * (max - min) + min;

    const interval = setInterval(() => {
      const timeLeft = animationEnd - Date.now();

      if (timeLeft <= 0) {
        return clearInterval(interval);
      }

      const particleCount = 45 * (timeLeft / duration);

      // Launch confetti from left and right sides
      confetti({
        ...defaults,
        particleCount,
        origin: { x: randomInRange(0.1, 0.3), y: Math.random() - 0.2 }
      });
      confetti({
        ...defaults,
        particleCount,
        origin: { x: randomInRange(0.7, 0.9), y: Math.random() - 0.2 }
      });
    }, 300);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="flex flex-col items-center justify-center space-y-6 text-center animate-fade-in">
      {/* Gift icon with heartbeat animation */}
      <div className="relative">
        <div className="absolute inset-0 bg-pink-200 rounded-full scale-125 animate-ping opacity-35"></div>
        <div className="w-24 h-24 bg-gradient-to-br from-pink-500 to-rose-600 rounded-full flex items-center justify-center text-white shadow-2xl relative z-10 animate-bounce">
          <Gift className="w-12 h-12" />
        </div>
      </div>

      <div className="space-y-4">
        <h1 className="text-3xl md:text-4xl font-extrabold text-pink-600 tracking-wide leading-tight drop-shadow-sm">
          WSZYSTKIEGO NAJLEPSZEGO! 🎉💖
        </h1>
        
        <div className="w-16 h-1 bg-gradient-to-r from-pink-300 via-rose-400 to-pink-300 mx-auto rounded-full" />

        <p className="text-gray-700 font-extrabold text-xl md:text-2xl mt-4 px-2 leading-relaxed text-pink-700 bg-pink-50/55 rounded-2xl py-6 border border-pink-100/50 shadow-sm">
          Twój prezent jest ukryty pod łóżkiem! Buziaki! 😘
        </p>
      </div>

      {/* Floating small icons decoration */}
      <div className="flex justify-center space-x-2 text-pink-400 animate-pulse-slow">
        <Heart className="w-5 h-5 fill-current" />
        <Heart className="w-5 h-5 fill-current scale-125 mx-1" />
        <Heart className="w-5 h-5 fill-current" />
      </div>
    </div>
  );
}
