import React, { useEffect, useState } from "react";

interface SnapScrollIndicatorProps {
  sections: string[];
  labels: string[];
  subSections?: {
    [key: string]: { ids: string[]; labels: string[] };
  };
}

const SnapScrollIndicator: React.FC<SnapScrollIndicatorProps> = ({
  sections,
  labels,
  subSections = {},
}) => {
  const [active, setActive] = useState(0);
  const [activeSub, setActiveSub] = useState<number | null>(null);

  useEffect(() => {
    const mainContainer = document.querySelector(".snap-container");

    const handleScroll = () => {
      sections.forEach((id, index) => {
        const section = document.getElementById(id);
        if (section) {
          const rect = section.getBoundingClientRect();
          const viewportCenter = window.innerHeight / 2;

          if (rect.top <= viewportCenter && rect.bottom >= viewportCenter) {
            setActive(index);

            if (subSections[id]) {
              // ищем контейнер процесса
              const processContainer = section.querySelector(
                ".process-scroll"
              ) as HTMLElement | null;

              if (processContainer) {
                const subIds = subSections[id].ids;
                subIds.forEach((subId, subIndex) => {
                  const sub = document.getElementById(subId);
                  if (sub) {
                    const subRect = sub.getBoundingClientRect();
                    if (
                      subRect.top <= viewportCenter &&
                      subRect.bottom >= viewportCenter
                    ) {
                      setActiveSub(subIndex);
                    }
                  }
                });
              }
            } else {
              setActiveSub(null);
            }
          }
        }
      });
    };

    if (mainContainer) {
      mainContainer.addEventListener("scroll", handleScroll);
    }

    // если есть вложенный контейнер (process-scroll), слушаем и его
    const processContainer = document.querySelector(".process-scroll");
    if (processContainer) {
      processContainer.addEventListener("scroll", handleScroll);
    }

    handleScroll();

    return () => {
      if (mainContainer)
        mainContainer.removeEventListener("scroll", handleScroll);
      if (processContainer)
        processContainer.removeEventListener("scroll", handleScroll);
    };
  }, [sections, subSections]);

  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div className="fixed right-6 top-1/2 -translate-y-1/2 flex flex-col gap-4 z-50">
      {sections.map((id, index) => (
        <div key={id} className="flex flex-col items-center gap-2">
          {/* Главная точка */}
          <div className="relative group flex items-center">
            <span className="absolute right-8 px-2 py-1 text-sm text-white bg-gray-800 rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap">
              {labels[index]}
            </span>

            <button
              onClick={() => scrollTo(id)}
              aria-label={`Go to ${id}`}
              className={`w-3 h-3 rounded-full transition-all duration-300 ${
                active === index ? "bg-yellow-500 scale-125" : "bg-gray-400"
              }`}
            />
          </div>

          {/* Мини-точки для саб-секций */}
<div
  className={`flex flex-col gap-2 ml-1 transition-all duration-500 overflow-hidden ${
    active === index && subSections[id]
      ? "opacity-100 max-h-40 translate-y-0"
      : "opacity-0 max-h-0 -translate-y-2 pointer-events-none"
  }`}
>
  {subSections[id]?.ids.map((subId, subIndex) => (
    <button
      key={subId}
      onClick={() => scrollTo(subId)}
      aria-label={`Go to ${subId}`}
      className={`w-2 h-2 rounded-full transition-all duration-300 ${
        activeSub === subIndex
          ? "bg-yellow-400 scale-110"
          : "bg-gray-300"
      }`}
    />
  ))}
</div>

        </div>
      ))}
    </div>
  );
};

export default SnapScrollIndicator;
