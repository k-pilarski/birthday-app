/**
 * WelcomeScreen renders the opening greeting.
 * Props:
 * - onNext: callback to advance to the next screen.
 */
export default function WelcomeScreen({ onNext }) {
  return (
    <div className="flex flex-col items-center justify-center space-y-6 text-center">
      {/* Animated icon container */}
      <div className="w-20 h-20 bg-pink-100 rounded-full flex items-center justify-center animate-pulse-slow shadow-inner">
        <span className="text-4xl">🎁</span>
      </div>

      <h1 className="text-3xl md:text-4xl font-extrabold text-pink-600 leading-tight">
        Cześć Skarbie! Mam dla Ciebie niespodziankę 💖
      </h1>

      <p className="text-gray-600 text-lg leading-relaxed max-w-sm">
        Z okazji Twoich urodzin przygotowałem coś specjalnego. Gotowa?
      </p>

      <button
        onClick={onNext}
        className="mt-6 px-10 py-4 bg-pink-500 hover:bg-pink-600 text-white font-extrabold text-xl rounded-full shadow-lg hover:shadow-pink-400/50 transform hover:-translate-y-1 active:translate-y-0 hover:scale-105 active:scale-100 transition-all duration-300 animate-bounce cursor-pointer"
      >
        Zaczynamy! 💖
      </button>
    </div>
  );
}
