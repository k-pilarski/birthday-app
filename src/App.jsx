import { useState } from 'react';
import FloatingHearts from './components/FloatingHearts';
import WelcomeScreen from './components/WelcomeScreen';
import PolaroidGallery from './components/PolaroidGallery';
import QuizScreen from './components/QuizScreen';
import MemoryGame from './components/MemoryGame';
import FinalDoor from './components/FinalDoor';
import SuccessScreen from './components/SuccessScreen';

/**
 * Main application component controlling the navigation state across screens.
 * Features a glassmorphic container card and a persistent floating hearts background.
 */
export default function App() {
  const [currentScreen, setCurrentScreen] = useState('welcome');

  // Swaps out active screen depending on navigation state
  const renderScreen = () => {
    switch (currentScreen) {
      case 'welcome':
        return <WelcomeScreen onNext={() => setCurrentScreen('gallery')} />;
      case 'gallery':
        return <PolaroidGallery onNext={() => setCurrentScreen('quiz')} />;
      case 'quiz':
        return <QuizScreen onNext={() => setCurrentScreen('minigame')} />;
      case 'minigame':
        return <MemoryGame onNext={() => setCurrentScreen('finaldoor')} />;
      case 'finaldoor':
        return <FinalDoor onNext={() => setCurrentScreen('success')} />;
      case 'success':
        return <SuccessScreen />;
      default:
        return (
          <div className="text-center text-pink-600 font-bold">
            Nieznany stan aplikacji.
          </div>
        );
    }
  };

  return (
    <div className="min-h-screen w-full flex items-center justify-center bg-gradient-to-tr from-pink-100 to-rose-200 relative p-4 overflow-hidden">
      {/* Floating hearts background animation */}
      <FloatingHearts />

      {/* Center card container */}
      <main className="w-full max-w-md md:max-w-lg bg-white/92 backdrop-blur-md rounded-3xl shadow-2xl p-6 md:p-10 border border-white/50 z-10 transition-all duration-300">
        {renderScreen()}
      </main>
    </div>
  );
}
