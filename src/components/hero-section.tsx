import { Button } from "@/components/ui/button"
import { ArrowDown, Download } from "lucide-react"
import { AnimatedBackground } from "@/components/animated-background"
import { EnhancedTypingAnimation } from "@/components/enhanced-typing-animation"
import { SOCIALS, openResume } from "@/config/socials"

export function HeroSection() {
  const scrollToWork = () => {
    const element = document.getElementById("work")
    if (element) {
      element.scrollIntoView({ behavior: "smooth" })
    }
  }

  const roles = [
    "MERN Stack Developer",
    "Full-Stack JavaScript Engineer", 
    "React Frontend Developer",
    "Node.js Backend Developer",
    "UI-Focused Engineer",
    "Web Performance Enthusiast",
    "Open-Source Contributor"
  ]

  return (
    <section className="min-h-screen flex items-center justify-center pt-20 pb-16 relative overflow-hidden">
      {/* Space-themed Animated Background */}
      <AnimatedBackground />
      
      <div className="container max-w-5xl relative z-10">
        <div className="text-center space-y-8 lg:space-y-12">
          {/* Hero Typography Block */}
          <div className="space-y-6">
            {/* Static Hello + Name */}
            <div className="space-y-2">
              <h1 className="text-responsive-5xl md:text-responsive-6xl font-bold tracking-tight text-text-primary leading-tight">
                Hello, I'm
              </h1>
              <h2 className="text-responsive-5xl md:text-responsive-6xl font-bold tracking-tight text-brand leading-tight">
                Akshith Macharla
              </h2>
            </div>
            
            {/* Typing Animation for Roles */}
            <div className="text-responsive-3xl md:text-responsive-4xl font-semibold tracking-tight text-text-secondary leading-tight min-h-[1.2em]">
              <EnhancedTypingAnimation 
                roles={roles}
                cursorColor="#14B8A6"
                typingSpeed={100}
                pauseDuration={2000}
              />
            </div>
            
            {/* Static Subhead */}
            <div className="mt-8 space-y-4 animate-fade-in" style={{ animationDelay: "1s", animationFillMode: "both" }}>
              <p className="text-responsive-lg md:text-responsive-xl text-text-secondary max-w-4xl mx-auto leading-relaxed px-4">
                I'm a passionate MERN Stack Developer with experience in building modern, responsive, and user-friendly web applications.
                I love blending clean design with efficient code to create seamless user experiences.
                Let's collaborate to bring your ideas to life with powerful, high-performance solutions!
              </p>
            </div>
          </div>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center pt-8 animate-fade-in" style={{ animationDelay: "1.5s", animationFillMode: "both" }}>
            <Button 
              size="lg" 
              onClick={scrollToWork}
              className="group hover:shadow-lg hover:shadow-brand/20 transition-all duration-normal hover-scale w-full sm:w-auto min-touch"
              aria-label="View my work and projects"
            >
              View Work
              <ArrowDown className="ml-2 h-4 w-4 group-hover:translate-y-1 transition-transform duration-fast" />
            </Button>
            
            <Button 
              variant="outline" 
              size="lg"
              onClick={openResume}
              className="group hover:bg-brand/5 hover:border-brand/50 transition-all duration-normal w-full sm:w-auto min-touch"
              aria-label="Download Akshith's resume"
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