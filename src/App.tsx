import React from "react";
import HeroSection from "./components/HeroSection";
import { LanguageProvider } from "./contexts/LanguageContext";
import ProcessSection from "./components/ProcessSection";
import BackgroundAnimation from "./components/BackgroundAnimation";
import ServicesSection from "./components/ServicesSection";
// import Header from "./components/Header";
import SnapScrollIndicator from "./components/SnapScrollIndicator";

const App = () => {
  const sections = ["hero", "process", "services"];

  const scrollToSection = (id: string) => {
    const section = document.getElementById(id);
    if (section) {
      section.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <div className="relative h-screen overflow-y-scroll snap-container snap-y snap-mandatory scrollbar-hide">
      <BackgroundAnimation />

      <LanguageProvider>
        {/* <section className="fixed left-0">
          <Header />
        </section> */}

        <section id="hero" className="h-screen snap-start">
          <HeroSection scrollToSection={scrollToSection} />
        </section>

        <section id="process" className="h-screen snap-start">
          <ProcessSection />
        </section>

        <section id="services" className="h-screen snap-start z-10" data-section="2">
          <ServicesSection />
        </section>

        {/* Индикатор справа */}
        <SnapScrollIndicator
          sections={["hero", "process", "services"]}
          labels={["Home", "Process", "Services"]}
          subSections={{
            process: {
              ids: ["process-1", "process-2", "process-3", "process-4"],
              labels: ["Intro", "Step 1", "Step 2", "Step 3", "Step 4"],
            },
          }}
        />

      </LanguageProvider>
    </div>
  );
};

export default App;
