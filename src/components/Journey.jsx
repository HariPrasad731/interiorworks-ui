import { useState } from "react";
import { journeyData } from "../data/journeyData";

export default function Journey() {
  const [active, setActive] = useState(0);
  const [transform, setTransform] = useState(
    "perspective(1200px) rotateX(0deg) rotateY(0deg)"
  );

  const handleMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    const rotateX = ((y / rect.height) - 0.5) * -20;
    const rotateY = ((x / rect.width) - 0.5) * 20;

    setTransform(
      `perspective(1200px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale(1.05)`
    );
  };

  const resetTransform = () => {
    setTransform(
      "perspective(1200px) rotateX(0deg) rotateY(0deg) scale(1)"
    );
  };

  return (
    <section className="max-w-6xl mx-auto px-6 py-20">
      <h2 className="text-3xl font-semibold mb-2">
        Interior Design Journey
      </h2>
      <p className="text-gray-500 mb-10">
        From empty space to a finished dream home
      </p>

      {/* Step buttons */}
      <div className="flex gap-3 mb-10 overflow-x-auto">
        {journeyData.map((step, i) => (
          <button
            key={step.title}
            onClick={() => setActive(i)}
            className={`px-4 py-2 rounded-full border transition ${
              active === i
                ? "bg-black text-white dark:bg-white dark:text-black"
                : "bg-white dark:bg-gray-800"
            }`}
          >
            {step.title}
          </button>
        ))}
      </div>

      {/* Content */}
      <div className="grid md:grid-cols-2 gap-10 items-center">
        {/* Text */}
        <div className="bg-white dark:bg-gray-800 p-6 rounded-2xl shadow">
          <h3 className="text-2xl font-semibold mb-4">
            {journeyData[active].title}
          </h3>
          <p className="text-gray-600 dark:text-gray-400 leading-relaxed">
            {journeyData[active].desc}
          </p>
        </div>

        {/* Image (3D ENABLED ONLY FOR 3D STAGE) */}
        <div
          className="rounded-3xl overflow-hidden shadow-xl transition-transform duration-200"
          style={active === 2 ? { transform } : {}}
          onMouseMove={active === 2 ? handleMouseMove : undefined}
          onMouseLeave={resetTransform}
        >
          <img
            src={journeyData[active].img}
            alt={journeyData[active].title}
            className="h-80 w-full object-cover"
          />
        </div>
      </div>

      {/* Hint */}
      {active === 2 && (
        <p className="mt-4 text-sm text-gray-500">
          ✨ Move your cursor over the image to explore the 3D view
        </p>
      )}
    </section>
  );
}
