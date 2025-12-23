import { useState } from "react";

const costItems = [
  { label: "Design & Planning", min: 30000, max: 150000 },
  { label: "Materials", min: 80000, max: 500000 },
  { label: "Furniture", min: 60000, max: 400000 },
  { label: "Lighting", min: 20000, max: 150000 },
  { label: "Execution", min: 50000, max: 300000 },
];

export default function CostEstimator() {
  const [values, setValues] = useState(
    costItems.map((item) => (item.min + item.max) / 2)
  );

  const updateValue = (index, value) => {
    const updated = [...values];
    updated[index] = Number(value);
    setValues(updated);
  };

  const total = values.reduce((a, b) => a + b, 0);

  return (
    <section className="bg-[#efece7] dark:bg-gray-800 py-20">
      <div className="max-w-6xl mx-auto px-6">
        <h2 className="text-3xl font-semibold mb-3">
          Cost Estimation
        </h2>
        <p className="text-gray-600 dark:text-gray-400 mb-10">
          Adjust the sliders to get an approximate cost for your interior project
        </p>

        <div className="grid md:grid-cols-2 gap-8">
          {costItems.map((item, index) => (
            <div
              key={item.label}
              className="bg-white dark:bg-gray-900 p-6 rounded-2xl shadow"
            >
              <div className="flex justify-between mb-3">
                <h4 className="font-medium">{item.label}</h4>
                <span className="font-semibold">
                  ₹{values[index].toLocaleString()}
                </span>
              </div>

              <input
                type="range"
                min={item.min}
                max={item.max}
                step={5000}
                value={values[index]}
                onChange={(e) => updateValue(index, e.target.value)}
                className="w-full accent-black dark:accent-white"
              />

              <div className="flex justify-between text-sm text-gray-400 mt-1">
                <span>₹{item.min.toLocaleString()}</span>
                <span>₹{item.max.toLocaleString()}</span>
              </div>
            </div>
          ))}
        </div>

        {/* TOTAL */}
        <div className="mt-12 bg-black text-white dark:bg-white dark:text-black rounded-2xl p-6 flex justify-between items-center">
          <span className="text-lg font-medium">
            Estimated Total Cost
          </span>
          <span className="text-2xl font-bold">
            ₹{total.toLocaleString()}
          </span>
        </div>
      </div>
    </section>
  );
}
