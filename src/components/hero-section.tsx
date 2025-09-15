import { Button } from "@/components/ui/button"
import { ArrowDown, Download } from "lucide-react"
import { AnimatedBackground } from "@/components/animated-background"
import { TypingAnimation } from "@/components/typing-animation"
import { SOCIAL_LINKS } from "@/lib/link-utils"

export function HeroSection() {
  const scrollToWork = () => {
    const element = document.getElementById("work")
    if (element) {
      element.scrollIntoView({ behavior: "smooth" })
    }
  }

  const downloadCV = () => {
    window.open(SOCIAL_LINKS.resumeDownload, '_blank')
  }

  const typingTexts = [
    "Hello, I'm",
    "Akshith Macharla", 
    "MERN Stack Developer"
  ]

  return (
    <section className="min-h-screen flex items-center justify-center pt-20 pb-16 relative overflow-hidden">
      {/* Space-themed Animated Background */}
      <AnimatedBackground />
      
      <div className="container max-w-5xl relative z-10">
        <div className="text-center space-y-8 lg:space-y-12">
          {/* Typing Animation Block */}
          <div className="space-y-6">
            <TypingAnimation
              texts={typingTexts}
              className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-bold tracking-tight text-text-primary leading-tight"
              speed={80}
              cursorColor="#14B8A6"
            />
            
            {/* Static Subhead */}
            <div className="mt-8 space-y-4 animate-fade-in" style={{ animationDelay: "3s", animationFillMode: "both" }}>
              <p className="text-base sm:text-lg md:text-xl lg:text-2xl text-text-secondary max-w-4xl mx-auto leading-relaxed px-4">
                I'm a passionate MERN Stack Developer with experience in building modern, responsive, and user-friendly web applications.
                I love blending clean design with efficient code to create seamless user experiences.
                Let's collaborate to bring your ideas to life with powerful, high-performance solutions!
              </p>
            </div>
          </div>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center pt-8 animate-fade-in" style={{ animationDelay: "3.5s", animationFillMode: "both" }}>
            <Button 
              size="lg" 
              onClick={scrollToWork}
              className="group hover:shadow-lg hover:shadow-brand/20 transition-all duration-normal hover-scale w-full sm:w-auto"
            >
              View Work
              <ArrowDown className="ml-2 h-4 w-4 group-hover:translate-y-1 transition-transform duration-fast" />
            </Button>
            
            <Button 
              variant="outline" 
              size="lg"
              onClick={downloadCV}
              className="group hover:bg-brand/5 hover:border-brand/50 transition-all duration-normal w-full sm:w-auto"
            >
              <Download className="mr-2 h-4 w-4 group-hover:scale-110 transition-transform duration-fast" />
              Download Resume
            </Button>
          </div>
        </div>
      </div>
    </section>
  )
}