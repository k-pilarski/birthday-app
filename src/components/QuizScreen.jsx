import { useState } from 'react';
import { HelpCircle, CheckCircle, AlertCircle } from 'lucide-react';

/**
 * QuizScreen displays 6 questions. Correct answers reveal a letter of "KOCHAM".
 * Wrong answers display a custom error message.
 * Props:
 * - onNext: callback to advance to the next screen.
 */
export default function QuizScreen({ onNext }) {
  const secretWord = "KOCHAM";
  const [currentQuestionIdx, setCurrentQuestionIdx] = useState(0);
  const [selectedAnswerIdx, setSelectedAnswerIdx] = useState(null);
  const [showError, setShowError] = useState(false);
  const [answeredCorrectly, setAnsweredCorrectly] = useState(false);

  // Track revealed letters. e.g., [true, false, ...] means K is revealed, others hidden.
  const [revealedLetters, setRevealedLetters] = useState(Array(6).fill(false));

  const questions = [
    {
      question: "Gdzie pojechaliśmy na naszą pierwszą wspólną wycieczkę?",
      options: [
        "Słoneczne Włochy 🇮🇹",
        "Polskie Tatry 🏔️",
        "Romantyczny Paryż 🗼",
        "Szumiące Morze Bałtyckie 🌊"
      ],
      correctAnswer: 1, // Polskie Tatry
    },
    {
      question: "Jaki jest mój ulubiony sposób spędzania wieczoru z Tobą?",
      options: [
        "Oglądanie filmów pod wspólnym kocykiem 🍿",
        "Szalona zabawa w głośnym klubie 🕺",
        "Granie w gry komputerowe do rana 🎮",
        "Długie zakupy w galerii handlowej 🛍️"
      ],
      correctAnswer: 0, // Oglądanie filmów pod wspólnym kocykiem
    },
    {
      question: "Jaki film obejrzeliśmy razem jako pierwszy?",
      options: [
        "Przerażający horror w ciemnym kinie 👻",
        "Klasyczny i smutny wyciskacz łez 😭",
        "Zwariowaną komedię romantyczną 💑",
        "Akcyjny film o superbohaterach 🦸"
      ],
      correctAnswer: 0, // Przerażający horror w ciemnym kinie
    },
    {
      question: "Które z moich popisowych dań smakuje Ci najbardziej?",
      options: [
        "Poranna, puszysta jajecznica 🍳",
        "Pieczona pizza z zamrażarki 🍕",
        "Makaron w aksamitnym sosie śmietankowym 🍝",
        "Chrupiące, rumiane tosty z serem 🥪"
      ],
      correctAnswer: 1, // Pieczona pizza z zamrażarki
    },
    {
      question: "Gdzie odbyła się nasza oficjalnie pierwsza randka?",
      options: [
        "W klimatycznej, pachnącej kawiarni ☕",
        "W zielonym parku pod starym drzewem 🌳",
        "W eleganckiej restauracji włoskiej 🍷",
        "W kinie na ostatnich rzędach 🎬"
      ],
      correctAnswer: 0, // W klimatycznej, pachnącej kawiarni
    },
    {
      question: "Jaka jest nasza wspólna, mała tradycja każdego dnia?",
      options: [
        "Czuły buziak na dzień dobry 💋",
        "Szybkie, cotygodniowe sprzątanie mieszkania 🧹",
        "Długie niedzielne spanie aż do samego południa 💤",
        "Wspólne robienie dużych zakupów spożywczych 🛒"
      ],
      correctAnswer: 0, // Czuły buziak na dzień dobry
    }
  ];

  const currentQuestion = questions[currentQuestionIdx];

  const handleAnswerSelect = (optionIdx) => {
    if (answeredCorrectly) return; // Prevent clicking after correct answer

    setSelectedAnswerIdx(optionIdx);

    if (optionIdx === currentQuestion.correctAnswer) {
      setShowError(false);
      setAnsweredCorrectly(true);
      // Reveal the corresponding letter
      setRevealedLetters(prev => {
        const next = [...prev];
        next[currentQuestionIdx] = true;
        return next;
      });
    } else {
      setShowError(true);
    }
  };

  const handleNext = () => {
    if (currentQuestionIdx < questions.length - 1) {
      setCurrentQuestionIdx(prev => prev + 1);
      setSelectedAnswerIdx(null);
      setShowError(false);
      setAnsweredCorrectly(false);
    } else {
      onNext();
    }
  };

  return (
    <div className="flex flex-col items-center space-y-6 text-center">
      {/* Header section with icon */}
      <div className="flex items-center space-x-2 text-pink-500">
        <HelpCircle className="w-6 h-6 animate-bounce" />
        <h1 className="text-2xl md:text-3xl font-extrabold text-pink-600">
          Krótki Quiz o Nas!
        </h1>
      </div>
      <p className="text-gray-500 text-sm">
        Za każdą poprawną odpowiedź otrzymasz literkę do tajnego hasła.
      </p>

      {/* Secret Password State Display */}
      <div className="w-full bg-pink-50 border border-pink-100 rounded-2xl p-4 flex flex-col items-center justify-center space-y-2">
        <span className="text-xs font-bold text-pink-400 tracking-widest uppercase">Hasło:</span>
        <div className="flex space-x-2">
          {secretWord.split('').map((letter, index) => (
            <div
              key={index}
              className={`w-10 h-10 flex items-center justify-center font-extrabold text-lg rounded-lg border-2 transition-all duration-500 transform ${revealedLetters[index]
                ? "bg-pink-500 text-white border-pink-500 scale-110 shadow-md"
                : "bg-white text-transparent border-pink-200"
                }`}
            >
              {revealedLetters[index] ? letter : "?"}
            </div>
          ))}
        </div>
      </div>

      {/* Progress indicators */}
      <div className="w-full flex items-center justify-between text-xs font-bold text-gray-400 px-1">
        <span>PYTANIE {currentQuestionIdx + 1} Z {questions.length}</span>
        <span>{Math.round(((currentQuestionIdx) / questions.length) * 100)}% UKOŃCZONE</span>
      </div>
      <div className="w-full bg-gray-100 h-2 rounded-full overflow-hidden">
        <div
          className="bg-pink-500 h-full transition-all duration-300"
          style={{ width: `${((currentQuestionIdx + (answeredCorrectly ? 1 : 0)) / questions.length) * 100}%` }}
        />
      </div>

      {/* Active Question Box */}
      <div className="w-full space-y-4">
        <h2 className="text-lg md:text-xl font-bold text-gray-800 leading-snug">
          {currentQuestion.question}
        </h2>

        <div className="grid grid-cols-1 gap-3">
          {currentQuestion.options.map((option, idx) => {
            // Check button style based on click result
            let btnClass = "border-pink-200 text-gray-700 bg-white hover:bg-pink-50 hover:border-pink-300";
            if (selectedAnswerIdx === idx) {
              if (idx === currentQuestion.correctAnswer) {
                btnClass = "bg-green-500 text-white border-green-500 shadow-md";
              } else {
                btnClass = "bg-red-400 text-white border-red-400 shadow-md";
              }
            } else if (answeredCorrectly && idx === currentQuestion.correctAnswer) {
              btnClass = "bg-green-100 text-green-700 border-green-300";
            }

            return (
              <button
                key={idx}
                disabled={answeredCorrectly}
                onClick={() => handleAnswerSelect(idx)}
                className={`w-full py-3.5 px-4 text-left font-medium rounded-xl border-2 transition-all duration-200 focus:outline-none cursor-pointer ${btnClass}`}
              >
                {option}
              </button>
            );
          })}
        </div>
      </div>

      {/* Result feedback area */}
      <div className="h-16 w-full flex items-center justify-center">
        {showError && (
          <div className="flex items-center space-x-2 text-rose-500 font-bold text-sm bg-rose-50 border border-rose-100 rounded-xl px-4 py-2 animate-bounce">
            <AlertCircle className="w-5 h-5 shrink-0" />
            <span>Ups! Spróbuj jeszcze raz 🥺</span>
          </div>
        )}

        {answeredCorrectly && (
          <div className="flex flex-col items-center space-y-1">
            <div className="flex items-center space-x-2 text-green-600 font-bold text-sm bg-green-50 border border-green-100 rounded-xl px-4 py-2">
              <CheckCircle className="w-5 h-5 shrink-0" />
              <span>Świetnie! Poprawna odpowiedź 🎉</span>
            </div>
          </div>
        )}
      </div>

      {/* Navigation Button */}
      {answeredCorrectly && (
        <button
          onClick={handleNext}
          className="w-full py-3 bg-pink-500 hover:bg-pink-600 text-white font-bold text-lg rounded-xl shadow-lg hover:shadow-pink-300/50 transform active:scale-98 transition-all duration-200 cursor-pointer"
        >
          {currentQuestionIdx < questions.length - 1 ? "Dalej ➡️" : "Odbierz klucz w Minigrze!"}
        </button>
      )}
    </div>
  );
}
