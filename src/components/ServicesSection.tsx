import React, { useRef, useEffect } from "react";
import { useLanguage } from "../contexts/LanguageContext";
import { ArrowRight, BookOpen, Check, FileText, Users } from "lucide-react";

interface ServiceSectionProps {}

const ServiceSection: React.FC<ServiceSectionProps> = () => {
  const { t } = useLanguage();

  const services = [
    {
      title: t("services.consulting.title"),
      description: t("services.consulting.description"),
      features: [
        t("services.consulting.feature1"),
        t("services.consulting.feature2"),
        t("services.consulting.feature3"),
      ],
      color: "from-yellow-400 via-yellow-500 to-yellow-600",
      icon: <Users size={28} />,
    },
    {
      title: t("services.documentation.title"),
      description: t("services.documentation.description"),
      features: [
        t("services.documentation.feature1"),
        t("services.documentation.feature2"),
        t("services.documentation.feature3"),
      ],
      color: "from-yellow-500 via-yellow-600 to-amber-500",
      icon: <FileText size={28} />,
    },
    {
      title: t("services.education.title"),
      description: t("services.education.description"),
      features: [
        t("services.education.feature1"),
        t("services.education.feature2"),
        t("services.education.feature3"),
      ],
      color: "from-amber-400 via-yellow-400 to-yellow-500",
      icon: <BookOpen size={28} />,
    },
  ];

  const cardRefs = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    cardRefs.current = cardRefs.current.slice(0, services.length);
  }, [services.length]);

  // 🔹 3D ховер эффект
  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>, index: number) => {
    const ref = cardRefs.current[index];
    if (!ref) return;

    const rect = ref.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;

    const rotateX = ((y - centerY) / centerY) * 10;
    const rotateY = ((x - centerX) / centerX) * 10;

    ref.style.transition = "transform 0.1s ease-out";
    ref.style.transform = `rotateX(${-rotateX}deg) rotateY(${rotateY}deg) scale(1.03)`;
  };

  const handleMouseLeave = (index: number) => {
    const ref = cardRefs.current[index];
    if (!ref) return;
    ref.style.transition = "transform 0.5s ease-out";
    ref.style.transform = "rotateX(0deg) rotateY(0deg) scale(1)";
  };

  return (
    <section className="h-screen py-20 relative overflow-x-hidden scrollbar-hide">
  {/* 🔹 Плавающие размытые кружки */}
  <div className="absolute inset-0 z-0">
    {[...Array(15)].map((_, i) => {
      const size = Math.random() * 80 + 20;
      const top = Math.random() * 100;
      const left = Math.random() * 100;
      const duration = Math.random() * 30 + 10;
      const delay = Math.random() * 5;
      return (
        <div
          key={i}
          className="absolute rounded-full bg-yellow-300 opacity-20 animate-float"
          style={{
            width: `${size}px`,
            height: `${size}px`,
            top: `${top}%`,
            left: `${left}%`,
            animationDuration: `${duration}s`,
            animationDelay: `${delay}s`,
            filter: "blur(8px)",
          }}
        />
      );
    })}
  </div>

  {/* 🔹 Жёлтый блок с тетрис-краями */}
  <div className="absolute inset-x-0 top-[40%] -translate-y-[40%] h-[500px] z-0 pointer-events-none">

    {/* 🔹 Тетрис-верх */}
    <svg className="w-full h-8" viewBox="0 0 100 8" preserveAspectRatio="none">
      <path
        d="M0,8 L0,4 L10,4 L10,0 L20,0 L20,4 L30,4 L30,8 L40,8 L40,4 L50,4 L50,0 L60,0 L60,4 L70,4 L70,8 L80,8 L80,4 L90,4 L90,0 L100,0 L100,8 Z"
        className="fill-yellow-400"
      />
    </svg>

    {/* 🔹 Основной блок */}
    <div className="w-full h-[484px] bg-yellow-400"></div>

    {/* 🔹 Тетрис-низ */}
    <svg className="w-full h-8" viewBox="0 0 100 8" preserveAspectRatio="none">
      <path
        d="M0,0 L0,4 L10,4 L10,8 L20,8 L20,4 L30,4 L30,0 L40,0 L40,4 L50,4 L50,8 L60,8 L60,4 L70,4 L70,0 L80,0 L80,4 L90,4 L90,8 L100,8 L100,0 Z"
        className="fill-yellow-400"
      />
    </svg>
  </div>

  {/* 🔹 Заголовок */}
  <div className="relative z-10 text-left left-20  mt-10 w-[40%] text-amber-800">
    <p className="text-2xl font-light">{t("services.description")}</p>
  </div>

  {/* 🔹 Карточки */}
  <div className="relative z-10 flex flex-col md:flex-row justify-center items-stretch gap-8 px-6 md:px-20">
    {services.map((service, index) => (
      <div
        key={index}
        ref={(el) => { cardRefs.current[index] = el; }}
        onMouseMove={(e) => handleMouseMove(e, index)}
        onMouseLeave={() => handleMouseLeave(index)}
        className={`relative flex-1 flex flex-col bg-gradient-to-br ${service.color} text-white rounded-xl shadow-lg p-6 md:p-8 cursor-pointer`}
      >
        <div className="mb-4">{service.icon}</div>
        <h3 className="text-2xl font-semibold mb-2 max-w-[60%]">{service.title}</h3>
        <p className="mb-4 text-base">{service.description}</p>
        <ul className="space-y-2 flex-1">
          {service.features.map((feature, i) => (
            <li key={i} className="flex items-center gap-2">
              <Check className="text-green-500" size={16} />
              <span>{feature}</span>
            </li>
          ))}
        </ul>
        <button className="mt-6 flex items-center justify-between bg-white text-black px-4 py-2 rounded-lg font-medium w-full group hover:bg-gray-100 transition-colors">
          <span>Learn More</span>
          <ArrowRight className="ml-2 transition-transform duration-300 group-hover:translate-x-2" />
        </button>
      </div>
    ))}
  </div>

  <style>{`
    @keyframes float {
      0% { transform: translate(0,0); opacity: 0.2; }
      50% { transform: translate(10px,-20px); opacity: 0.35; }
      100% { transform: translate(0,0); opacity: 0.2; }
    }
    .animate-float {
      animation-name: float;
      animation-iteration-count: infinite;
      animation-timing-function: ease-in-out;
    }
  `}</style>
</section>

  );
};

export default ServiceSection;
