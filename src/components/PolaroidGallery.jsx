import { Camera } from 'lucide-react';

/**
 * PolaroidGallery displays a list of mock photos styled as polaroids.
 * Props:
 * - onNext: callback to proceed to the quiz screen.
 */
export default function PolaroidGallery({ onNext }) {
  // Mock romantic images - easy to customize URLs
  const photos = [
    {
      id: 1,
      url: "https://images.unsplash.com/photo-1518199266791-5375a83190b7?w=300&h=300&fit=crop",
      caption: "Nasza miłość 💖",
      rotation: "-rotate-3 hover:rotate-0",
    },
    {
      id: 2,
      url: "https://images.unsplash.com/photo-1516589178581-6cd7833ae3b2?w=300&h=300&fit=crop",
      caption: "Magiczne chwile ✨",
      rotation: "rotate-3 hover:rotate-0",
    },
    {
      id: 3,
      url: "https://images.unsplash.com/photo-1526047932273-341f2a7631f9?w=300&h=300&fit=crop",
      caption: "Codzienny uśmiech 🌸",
      rotation: "-rotate-2 hover:rotate-0",
    },
  ];

  return (
    <div className="flex flex-col items-center space-y-6 text-center">
      {/* Title section */}
      <div className="space-y-2">
        <div className="flex items-center justify-center space-x-2 text-pink-500">
          <Camera className="w-6 h-6 animate-pulse" />
          <h1 className="text-3xl font-extrabold text-pink-600">
            Nasze chwile...
          </h1>
        </div>
        <p className="text-gray-500 text-sm italic">
          (Zanim przejdziesz dalej, uśmiechnij się!)
        </p>
      </div>

      {/* Polaroid Container */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 py-6 w-full justify-items-center">
        {photos.map((photo) => (
          <div
            key={photo.id}
            className={`w-48 bg-white p-3 pb-6 rounded shadow-lg border border-gray-100 transform ${photo.rotation} transition-all duration-300 hover:scale-105 hover:shadow-xl hover:z-20 cursor-pointer`}
          >
            <div className="aspect-square w-full overflow-hidden bg-gray-100 rounded-sm">
              <img
                src={photo.url}
                alt={photo.caption}
                className="w-full h-full object-cover grayscale-20 hover:grayscale-0 transition-all duration-500"
              />
            </div>
            <p className="mt-4 text-pink-600 font-medium text-center text-sm font-sans tracking-wide">
              {photo.caption}
            </p>
          </div>
        ))}
      </div>

      {/* Advance Button */}
      <button
        onClick={onNext}
        className="px-8 py-3 bg-pink-500 hover:bg-pink-600 text-white font-bold rounded-full shadow-md hover:shadow-pink-300/50 transform hover:-translate-y-0.5 transition-all duration-300 cursor-pointer text-lg"
      >
        Przejdź do Quizu
      </button>
    </div>
  );
}
