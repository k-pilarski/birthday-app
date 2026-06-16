import { useState, useEffect } from 'react';
import { Lock, Unlock, Sparkles } from 'lucide-react';

/**
 * MemoryGame renders a 4x3 memory matching grid with Bear and Cat emojis.
 * Props:
 * - onNext: callback to proceed to the Final Door screen.
 */
export default function MemoryGame({ onNext }) {
  const emojis = ['🐻', '🧸', '🐼', '🐱', '😸', '😽']; // 6 unique bear and cat emojis
  const [cards, setCards] = useState([]);
  const [selectedIndices, setSelectedIndices] = useState([]);
  const [isProcessing, setIsProcessing] = useState(false);
  const [isCompleted, setIsCompleted] = useState(false);

  // Initialize and shuffle cards
  useEffect(() => {
    initializeGame();
  }, []);

  const initializeGame = () => {
    // Duplicate emojis list to make pairs
    const doubleEmojis = [...emojis, ...emojis];
    
    // Fisher-Yates Shuffle
    const shuffled = doubleEmojis
      .map((emoji, index) => ({ id: index, emoji, isFlipped: false, isMatched: false }))
      .sort(() => Math.random() - 0.5);

    setCards(shuffled);
    setSelectedIndices([]);
    setIsProcessing(false);
    setIsCompleted(false);
  };

  const handleCardClick = (clickedIdx) => {
    // Ignore click if already processing, card already matched, or clicked card is already flipped
    if (isProcessing || cards[clickedIdx].isMatched || cards[clickedIdx].isFlipped) return;

    // Flip the clicked card
    const updatedCards = [...cards];
    updatedCards[clickedIdx].isFlipped = true;
    setCards(updatedCards);

    const newSelected = [...selectedIndices, clickedIdx];
    setSelectedIndices(newSelected);

    // If it's the second card selected in a turn, check for match
    if (newSelected.length === 2) {
      const [firstIdx, secondIdx] = newSelected;
      
      if (cards[firstIdx].emoji === cards[secondIdx].emoji) {
        // MATCH FOUND
        updatedCards[firstIdx].isMatched = true;
        updatedCards[secondIdx].isMatched = true;
        setCards(updatedCards);
        setSelectedIndices([]);

        // Check if all matched
        const allMatched = updatedCards.every(c => c.isMatched);
        if (allMatched) {
          setTimeout(() => {
            setIsCompleted(true);
          }, 400);
        }
      } else {
        // MISMATCH
        setIsProcessing(true);
        // Wait 1 second before flipping back
        setTimeout(() => {
          updatedCards[firstIdx].isFlipped = false;
          updatedCards[secondIdx].isFlipped = false;
          setCards(updatedCards);
          setSelectedIndices([]);
          setIsProcessing(false);
        }, 1000);
      }
    }
  };

  return (
    <div className="flex flex-col items-center space-y-6 text-center">
      {/* Title section */}
      <div className="space-y-2">
        <h1 className="text-2xl md:text-3xl font-extrabold text-pink-600">
          Kocie i Misiowe Memory!
        </h1>
        <p className="text-gray-500 text-sm max-w-xs mx-auto">
          Znajdź wszystkie pary, aby odblokować kłódkę do finału.
        </p>
      </div>

      {/* Play Grid */}
      {!isCompleted ? (
        <div className="grid grid-cols-4 gap-3 py-4 w-full max-w-xs mx-auto">
          {cards.map((card, idx) => (
            <button
              key={card.id}
              onClick={() => handleCardClick(idx)}
              className="aspect-square flex items-center justify-center text-3xl rounded-xl border-2 border-pink-200 transition-all duration-300 transform select-none cursor-pointer focus:outline-none"
              style={{
                backgroundColor: card.isFlipped || card.isMatched ? '#FFF' : '#FFD2E5',
                borderColor: card.isMatched ? '#86EFAC' : (card.isFlipped ? '#FBCFE8' : '#FBCFE8'),
                transform: card.isFlipped || card.isMatched ? 'rotateY(180deg)' : 'none',
              }}
            >
              <span 
                className="transition-all duration-200" 
                style={{ 
                  opacity: card.isFlipped || card.isMatched ? 1 : 0,
                  transform: 'rotateY(180deg)',
                  display: 'inline-block'
                }}
              >
                {card.emoji}
              </span>
            </button>
          ))}
        </div>
      ) : (
        /* Completed Unlocked State */
        <div className="py-8 flex flex-col items-center space-y-6 animate-fade-in w-full">
          {/* Padlock Unlocked Animation */}
          <div className="relative">
            <div className="absolute inset-0 bg-green-100 rounded-full scale-150 animate-ping opacity-25"></div>
            <div className="w-24 h-24 bg-green-500 rounded-full flex items-center justify-center text-white shadow-xl relative z-10 transform scale-110 transition-transform duration-500">
              <Unlock className="w-12 h-12 animate-bounce" />
            </div>
            <Sparkles className="absolute -top-3 -right-3 text-yellow-400 w-8 h-8 animate-pulse" />
          </div>

          <div className="space-y-2">
            <h2 className="text-2xl font-extrabold text-green-600">
              Kłódka Otwarta! 🔓
            </h2>
            <p className="text-pink-600 font-bold text-lg animate-pulse">
              Udało się! Jesteś super 🧸
            </p>
          </div>

          {/* Action button */}
          <button
            onClick={onNext}
            className="w-full max-w-xs py-3.5 bg-pink-500 hover:bg-pink-600 text-white font-extrabold text-xl rounded-2xl shadow-xl hover:shadow-pink-300/50 transform hover:-translate-y-0.5 active:translate-y-0 transition-all duration-200 cursor-pointer"
          >
            Idź po prezent!
          </button>
        </div>
      )}

      {/* Restart option */}
      {!isCompleted && cards.length > 0 && (
        <button
          onClick={initializeGame}
          className="text-xs text-pink-400 hover:text-pink-600 font-bold underline transition-colors cursor-pointer"
        >
          Zacznij od nowa
        </button>
      )}
    </div>
  );
}
