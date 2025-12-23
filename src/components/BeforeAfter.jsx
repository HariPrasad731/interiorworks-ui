import { useEffect, useState } from "react";

export default function BeforeAfter() {
  const [position, setPosition] = useState(50);
  const [autoPlay, setAutoPlay] = useState(true);

  // Auto-play animation
  useEffect(() => {
    if (!autoPlay) return;

    const interval = setInterval(() => {
      setPosition((prev) => {
        if (prev >= 85) return 15;
        return prev + 1;
      });
    }, 35);

    return () => clearInterval(interval);
  }, [autoPlay]);

  return (
    <section className="bg-white dark:bg-gray-800 py-20">
      <div className="max-w-6xl mx-auto px-6">
        <h2 className="text-3xl font-semibold mb-10">
          Before & After Comparison
        </h2>

        <div
          className="relative w-full h-[420px] rounded-3xl overflow-hidden shadow-xl select-none"
          onMouseEnter={() => setAutoPlay(false)}
          onMouseLeave={() => setAutoPlay(true)}
        >
          {/* BEFORE */}
          <img
            src="https://images.livspace-cdn.com/w:640/plain/https://d3gq2merok8n5r.cloudfront.net/abhinav/ond-1634120396-Obfdc/1-2025-1736068988-NDPD1/amj-1743406946-9EQzZ/wallpaint-1743672536-8RVUj/wp-21-1750853952-YbBhN.jpg
"
            alt="Before"
            className="absolute inset-0 w-full h-full object-cover"
          />
          {/* AFTER (HORIZONTAL REVEAL) */}
          <img
            src="https://i.pinimg.com/736x/5e/d2/be/5ed2be6eb0266ee0e43da9e1a36fb040.jpg"
            alt="After"
            className="absolute inset-0 h-full object-cover"
            style={{ width: `${position}%` }}
          />

          {/* DIVIDER */}
          <div
            className="absolute top-0 bottom-0 w-1 bg-white shadow"
            style={{ left: `${position}%` }}
          />

          {/* HANDLE */}
          <div
            className="absolute top-1/2 -translate-y-1/2 bg-white text-black rounded-full w-10 h-10 flex items-center justify-center shadow-lg"
            style={{ left: `calc(${position}% - 20px)` }}
          >
            ↔
          </div>

          {/* INPUT */}
          <input
            type="range"
            min="0"
            max="100"
            value={position}
            onChange={(e) => setPosition(e.target.value)}
            className="absolute inset-0 w-full h-full opacity-0 cursor-ew-resize"
          />

          {/* LABELS */}
          <div className="absolute top-6 left-6 bg-black/70 text-white px-4 py-1 rounded-full text-sm animate-pulse">
            BEFORE
          </div>

          <div className="absolute top-6 right-6 bg-black/70 text-white px-4 py-1 rounded-full text-sm animate-bounce">
            AFTER
          </div>
        </div>

        <p className="text-sm text-gray-500 mt-4">
          ⬅➡ Drag horizontally to compare the transformation
        </p>
      </div>
    </section>
  );
}
