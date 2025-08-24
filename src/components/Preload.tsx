import React, { useEffect, useState } from "react";
import { Rocket } from "lucide-react";

const Preload: React.FC = () => {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          return 100;
        }
        return prev + 1; // скорость загрузки
      });
    }, 30); // каждые 30мс
    return () => clearInterval(interval);
  }, []);

  // угол для заливки круга
  const angle = (progress / 100) * 360;

  return (
    <div className="fixed inset-0 flex items-center justify-center bg-white z-50">
      <div className="relative flex flex-col items-center justify-center">
        {/* 🔥 Круг с градиентом */}
        <svg className="w-60 h-60" viewBox="0 0 100 100">
          <circle
            cx="50"
            cy="50"
            r="45"
            stroke="#eee"
            strokeWidth="10"
            fill="none"
          />
          <circle
            cx="50"
            cy="50"
            r="45"
            stroke="url(#fireGradient)"
            strokeWidth="10"
            fill="none"
            strokeDasharray={2 * Math.PI * 45}
            strokeDashoffset={2 * Math.PI * 45 * (1 - progress / 100)}
            strokeLinecap="round"
            transform="rotate(-90 50 50)"
          />
          <defs>
            <linearGradient id="fireGradient" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#ff512f" />
              <stop offset="50%" stopColor="#f09819" />
              <stop offset="100%" stopColor="#ff512f" />
            </linearGradient>
          </defs>
        </svg>

        {/* 🚀 Иконка ракеты */}
        <Rocket
          className="absolute"
          size={32}
          style={{
            bottom: `${progress / 100 * 70}px`, // поднимается вверх
            transition: "bottom 0.3s linear",
            color: "#ff512f",
          }}
        />

        {/* Процент снизу */}
        <div className="mt-4 text-xl font-semibold text-gray-700">
          {progress}%
        </div>
      </div>
    </div>
  );
};

export default Preload;
