// src/components/hero-section.tsx
import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { ArrowDown, Download } from "lucide-react";
import Particles from "@/components/Particles";
import { EnhancedTypingAnimation } from "@/components/enhanced-typing-animation";
import { openResume } from "@/config/socials";
import SplitText from "@/components/SplitText";

export function HeroSection() {
  const scrollToWork = () => {
    const el = document.getElementById("work");
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  // detect dark mode
  const [isDark, setIsDark] = useState(
    typeof document !== "undefined" &&
      document.documentElement.classList.contains("dark")
  );
  useEffect(() => {
    const el = document.documentElement;
    const mo = new MutationObserver(() =>
      setIsDark(el.classList.contains("dark"))
    );
    mo.observe(el, { attributes: true, attributeFilter: ["class"] });
    return () => mo.disconnect();
  }, []);

  const roles = [
    "Data Scientist",
    "Machine Learning Engineer",
    "AI & Deep Learning Specialist",
    "Predictive Analytics Expert",
    "Business Intelligence Analyst",
    "Data Visualization Specialist",
    "SQL & Python Developer",
  ];

  // Bigger, clearer particles
  const particleColors = isDark
    ? ["#78FFD6", "#A8FF78"]
    : ["#0F172A", "#334155", "#64748B"];

  // ↑↑ make them obviously larger
  const particleBaseSize = isDark ? 220 : 200;
  const alphaParticles = !isDark;

  // control when typing animation should start
  const [showRoles, setShowRoles] = useState(false);

  return (
    <section className="relative min-h-screen flex items-center justify-center pt-20 pb-16 overflow-hidden">
      {/* Particles overlay (fills section, listens across window) */}
      <div className="absolute inset-0">
        <Particles
          className="w-full h-full"
          particleColors={particleColors}
          particleCount={300}
          particleSpread={10}
          speed={0.12}
          particleBaseSize={particleBaseSize}  // ← bigger size
          sizeRandomness={0.9}
          moveParticlesOnHover={true}
          listenOnWindow={true}                // ← reacts over text too
          alphaParticles={alphaParticles}
          disableRotation={false}
          cameraDistance={17}                  // ← slightly closer “camera” = visually larger
        />
      </div>

      <div className="container max-w-5xl relative z-10">
        <div className="text-center space-y-8 lg:space-y-12">
          {/* Greeting + Name with SplitText */}
          <div className="space-y-6">
            <div className="space-y-2">
              <SplitText
                text="Hello, I'm"
                tag="h1"
                className="text-responsive-5xl md:text-responsive-6xl font-bold tracking-tight text-text-primary leading-tight"
                splitType="chars"
                delay={80}
                duration={0.6}
                from={{ opacity: 0, y: 40 }}
                to={{ opacity: 1, y: 0 }}
              />
              <SplitText
                text="Mohammed Imtiyaz"
                tag="h2"
                className="text-responsive-5xl md:text-responsive-6xl font-bold tracking-tight text-brand leading-tight"
                splitType="chars"
                delay={100}
                duration={0.6}
                from={{ opacity: 0, y: 40 }}
                to={{ opacity: 1, y: 0 }}
                onLetterAnimationComplete={() =>
                  setTimeout(() => setShowRoles(true), 300)
                }
              />
            </div>

            {/* Typing animation appears only after SplitText completes */}
            <div className="text-responsive-3xl md:text-responsive-4xl font-semibold tracking-tight text-text-secondary leading-tight min-h-[1.2em]">
              {showRoles && (
                <EnhancedTypingAnimation
                  roles={roles}
                  cursorColor="#2563EB"
                  typingSpeed={100}
                  pauseDuration={2000}
                />
              )}
            </div>

            {/* Subtext */}
            <div
              className="mt-8 space-y-4 animate-fade-in"
              style={{ animationDelay: "1s", animationFillMode: "both" }}
            >
              <p className="text-responsive-lg md:text-responsive-xl text-text-secondary max-w-4xl mx-auto leading-relaxed px-4">
                Data Scientist (MS in Data Science &amp; Analytics, FAU) and
                ex-TCS Data Analyst. I build predictive models and BI dashboards
                that turn complex data into clear decisions — including
                improving sales-forecast accuracy by ~20% using ML and
                visualization.
              </p>
            </div>
          </div>

          {/* Buttons */}
          <div
            className="flex flex-col sm:flex-row gap-4 justify-center items-center pt-8 animate-fade-in"
            style={{ animationDelay: "1.5s", animationFillMode: "both" }}
          >
            <Button
              size="lg"
              onClick={scrollToWork}
              className="group hover:shadow-lg hover:shadow-brand/20 transition-all duration-normal hover-scale w-full sm:w-auto min-touch"
              aria-label="View case studies and projects"
            >
              View Case Studies
              <ArrowDown className="ml-2 h-4 w-4 group-hover:translate-y-1 transition-transform duration-fast" />
            </Button>

            <Button
              variant="outline"
              size="lg"
              onClick={openResume}
              className="group hover:bg-brand/5 hover:border-brand/50 transition-all duration-normal w-full sm:w-auto min-touch"
              aria-label="Download Mohammed Imtiyaz's resume"
            >
              <Download className="mr-2 h-4 w-4 group-hover:scale-110 transition-transform duration-fast" />
              Download Resume
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}