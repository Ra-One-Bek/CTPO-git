import React from "react";
import { FileText, Coins, Shield, TrendingUp } from "lucide-react";
import { useLanguage } from "../contexts/LanguageContext";
import { motion } from "framer-motion";

const ProcessSection: React.FC = () => {
  const { t } = useLanguage();

  const steps = [
    {
      icon: <FileText className="w-12 h-12" />,
      title: "process.step1.title",
      description: "process.step1.description",
    },
    {
      icon: <Coins className="w-12 h-12" />,
      title: "process.step2.title",
      description: "process.step2.description",
    },
    {
      icon: <Shield className="w-12 h-12" />,
      title: "process.step3.title",
      description: "process.step3.description",
    },
    {
      icon: <TrendingUp className="w-12 h-12" />,
      title: "process.step4.title",
      description: "process.step4.description",
    },
  ];

  return (
    <section className="h-screen snap-start" data-section="1">
      {/* Контейнер с внутренней прокруткой */}
      <div className="h-screen overflow-y-scroll snap-y snap-mandatory flex justify-end scrollbar-hide process-scroll">
        <div className="w-full max-w-3xl pr-12">
          {/* Экран 1 — Заголовок + описание */}
          <section
            id="process-0"
            className="h-screen snap-start flex flex-col justify-center items-end text-right"
          >
            <motion.h2
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, ease: "easeOut" }}
              className="text-4xl font-bold mb-6"
            >
              {t("process.title")}{" "}
              <span className="bg-gradient-to-r from-yellow-400 via-yellow-500 to-yellow-600 bg-clip-text text-transparent">
                {t("process.title.highlight")}
              </span>
            </motion.h2>

            <motion.p
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-gray-600 max-w-md"
            >
              {t("process.description")}
            </motion.p>
          </section>

          {/* Экраны 2..5 — карточки */}
          {steps.map((step, index) => (
            <section
              id={`process-${index + 1}`} // ✅ здесь index уже есть
              key={index}
              className="h-screen snap-start flex justify-end items-center"
            >
              <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{
                  duration: 0.6,
                  delay: 0.2,
                  type: "spring",
                  stiffness: 120,
                  damping: 12,
                }}
                className="bg-white shadow-xl rounded-2xl p-10 flex flex-col items-center text-center max-w-md"
              >
                <div className="mb-4 text-yellow-600">{step.icon}</div>
                <h3 className="text-2xl font-semibold mb-3">
                  {t(step.title)}
                </h3>
                <p className="text-gray-600 text-base">{t(step.description)}</p>
              </motion.div>
            </section>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProcessSection;
