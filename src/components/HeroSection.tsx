import React, { useState, useEffect } from "react";
import { useLanguage } from "../contexts/LanguageContext";
import { motion, type Variants } from "framer-motion";
import { Check } from "lucide-react"; // 👈 иконка галочки
import TechLines from "./TechLines";

interface HeroSectionProps {
  scrollToSection: (sectionId: string) => void;
}

const HeroSection: React.FC<HeroSectionProps> = ({ scrollToSection }) => {
  const { t } = useLanguage();
  const [animKey, setAnimKey] = useState(0);
  const [cursor, setCursor] = useState({ x: 0, y: 0 });
  const [showTooltip, setShowTooltip] = useState(false);

  // следим за позицией мыши
  useEffect(() => {
    const moveHandler = (e: MouseEvent) => {
      setCursor({ x: e.clientX, y: e.clientY });
    };
    window.addEventListener("mousemove", moveHandler);
    return () => window.removeEventListener("mousemove", moveHandler);
  }, []);

  const textVariant: Variants = {
    hidden: { opacity: 0, y: 50 },
    visible: (i: number = 0) => ({
      opacity: 1,
      y: 0,
      transition: {
        delay: i * 0.2,
        duration: 0.6,
        ease: [0.25, 0.1, 0.25, 1],
      },
    }),
  };

  return (
    <section className="h-screen snap-start px-6 lg:px-20 py-30" data-section="0">
      <div className="grid lg:grid-cols-2 gap-12 items-center max-w-6xl mx-auto">
        
        {/* Левый блок */}
        <div
          key={animKey}
          className="flex flex-col justify-center text-center lg:text-left py-10 relative"
        >
          <h1
            className="text-4xl lg:text-6xl font-extrabold leading-snug mb-6 leading-tight relative cursor-cell"
            onMouseEnter={() => setShowTooltip(true)}
            onMouseLeave={() => setShowTooltip(false)}
          >
            <motion.span
              className="text-gray-900 inline-block"
              variants={textVariant}
              initial="hidden"
              animate="visible"
              custom={0}
            >
              {t("hero.title.creating")}{" "}
            </motion.span>
            <motion.span
              className="bg-gradient-to-r from-yellow-400 via-yellow-500 to-yellow-600 bg-clip-text text-transparent inline-block"
              variants={textVariant}
              initial="hidden"
              animate="visible"
              custom={1}
            >
              {t("hero.title.digital")}
            </motion.span>
            <motion.span
              className="block text-gray-900 mt-2"
              variants={textVariant}
              initial="hidden"
              animate="visible"
              custom={2}
            >
              {t("hero.title.legal")}
            </motion.span>
          </h1>

          <motion.p
            className="text-lg lg:text-xl text-gray-600 leading-relaxed mb-8"
            variants={textVariant}
            initial="hidden"
            animate="visible"
            custom={3}
          >
            {t("hero.description")}
          </motion.p>

          <motion.button
            onClick={() => scrollToSection("services")}
            className="px-6 py-3 rounded-2xl bg-yellow-500 hover:bg-yellow-600 transition text-white font-medium shadow-md w-fit mx-auto lg:mx-0"
            variants={textVariant}
            initial="hidden"
            animate="visible"
            custom={4}
          >
            {t("hero.button.start")}
          </motion.button>
        </div>

        {/* Правый блок */}
        <div className="flex justify-center items-center relative">
          <TechLines />
        </div>
      </div>

      {/* Tooltip возле курсора */}
      {showTooltip && (
        <motion.div
          className="fixed z-50 w-64 bg-white shadow-xl rounded-xl border border-gray-200"
          style={{
            top: cursor.y + 20,
            left: cursor.x + 20,
            pointerEvents: "none",
          }}
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
        >
          {/* Верхние кружки */}
          <div className="flex gap-2 p-2">
            <span className="w-3 h-3 rounded-full bg-red-500"></span>
            <span className="w-3 h-3 rounded-full bg-yellow-500"></span>
            <span className="w-3 h-3 rounded-full bg-green-500"></span>
          </div>
          <div className="p-4 text-center">
            <h3 className="font-bold mb-3">Main Directions</h3>
            <ul className="space-y-2 text-left">
              {[
                "Legal Regulation",
                "Technical Standardization",
                "Taxation",
                "Investor Protection",
              ].map((item, i) => (
                <li key={i} className="flex items-center gap-2 text-gray-700">
                  <Check size={18} className="text-green-600" />
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </motion.div>
      )}
    </section>
  );
};

export default HeroSection;
