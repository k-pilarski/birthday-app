import { useState } from 'react';
import { KeyRound, Lock, AlertCircle } from 'lucide-react';

/**
 * FinalDoor screen validates the collected password "KOCHAM".
 * Props:
 * - onNext: callback to navigate to SuccessScreen.
 */
export default function FinalDoor({ onNext }) {
  const [password, setPassword] = useState('');
  const [showError, setShowError] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    
    // Validate password case-insensitively
    if (password.trim().toUpperCase() === 'KOCHAM') {
      setShowError(false);
      onNext();
    } else {
      setShowError(true);
    }
  };

  return (
    <div className="flex flex-col items-center space-y-6 text-center">
      {/* Locked door icon container */}
      <div className="w-20 h-20 bg-pink-100 rounded-full flex items-center justify-center text-pink-500 shadow-inner animate-pulse-slow">
        <Lock className="w-10 h-10" />
      </div>

      <div className="space-y-2">
        <h1 className="text-2xl md:text-3xl font-extrabold text-pink-600">
          Ostatnie zadanie!
        </h1>
        <p className="text-gray-500 text-sm max-w-xs mx-auto">
          Wpisz hasło, które zebrałaś podczas quizu.
        </p>
      </div>

      {/* Input Form */}
      <form onSubmit={handleSubmit} className="w-full max-w-sm space-y-4">
        <div className="relative">
          <input
            type="text"
            value={password}
            onChange={(e) => {
              setPassword(e.target.value);
              if (showError) setShowError(false);
            }}
            placeholder="Wpisz hasło..."
            className="w-full px-5 py-4 pl-12 bg-pink-50/50 border-2 border-pink-200 rounded-2xl text-lg font-bold text-center text-gray-800 placeholder-pink-300 focus:outline-none focus:border-pink-500 focus:ring-2 focus:ring-pink-100 transition-all duration-300 uppercase tracking-widest"
          />
          <KeyRound className="w-5 h-5 text-pink-400 absolute left-4 top-1/2 transform -translate-y-1/2" />
        </div>

        {/* Error message */}
        <div className="h-12 w-full flex items-center justify-center">
          {showError && (
            <div className="flex items-center space-x-2 text-rose-500 font-bold text-sm bg-rose-50 border border-rose-100 rounded-xl px-4 py-2 animate-bounce">
              <AlertCircle className="w-5 h-5 shrink-0" />
              <span>To nie to hasło, kochanie! Pomyśl jeszcze raz.</span>
            </div>
          )}
        </div>

        {/* Submit Button */}
        <button
          type="submit"
          className="w-full py-4 bg-pink-500 hover:bg-pink-600 text-white font-extrabold text-lg rounded-2xl shadow-xl hover:shadow-pink-400/30 transform hover:-translate-y-0.5 active:translate-y-0 transition-all duration-200 cursor-pointer"
        >
          Odblokuj Prezent 🎁
        </button>
      </form>
    </div>
  );
}
