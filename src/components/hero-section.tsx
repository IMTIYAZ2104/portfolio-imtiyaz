import { Button } from "@/components/ui/button"
import { ArrowDown, Download, ExternalLink } from "lucide-react"
import { AnimatedBackground } from "@/components/animated-background"

export function HeroSection() {
  const scrollToWork = () => {
    const element = document.getElementById("work")
    if (element) {
      element.scrollIntoView({ behavior: "smooth" })
    }
  }

  const downloadCV = () => {
    // This would trigger a PDF download
    alert("CV download would be triggered here")
  }

  return (
    <section className="min-h-screen flex items-center justify-center pt-20 pb-16 relative overflow-hidden">
      {/* Space-themed Animated Background */}
      <AnimatedBackground />
      
      <div className="container max-w-4xl relative z-10">
        <div className="text-center space-y-8">
          {/* Status Badge */}
          <div className="inline-flex items-center rounded-full bg-brand/10 px-4 py-2 text-sm font-medium text-brand border border-brand/20 animate-fade-in" style={{ animationDelay: "0.2s", animationFillMode: "both" }}>
            <div className="w-2 h-2 bg-brand rounded-full mr-2 animate-pulse" />
            Currently exploring advanced React patterns & Node performance tuning
          </div>

          {/* Main Headline */}
          <div className="space-y-4">
            <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold tracking-tight text-text-primary animate-fade-in" style={{ animationDelay: "0.4s", animationFillMode: "both" }}>
              Building clean, fast{" "}
              <span className="text-brand bg-gradient-to-r from-brand to-brand/80 bg-clip-text text-transparent animate-pulse">MERN experiences</span>{" "}
              that scale.
            </h1>
            
            <p className="text-xl md:text-2xl text-text-secondary max-w-3xl mx-auto leading-relaxed animate-fade-in" style={{ animationDelay: "0.6s", animationFillMode: "both" }}>
              MERN-focused developer shipping accessible, high-performance web apps with measurable impact—clean UI, reliable APIs, and rapid iteration from prototype to production.
            </p>
          </div>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center pt-8 animate-fade-in" style={{ animationDelay: "0.8s", animationFillMode: "both" }}>
            <Button 
              size="lg" 
              onClick={scrollToWork}
              className="group hover:shadow-lg hover:shadow-brand/20 transition-all duration-normal hover-scale"
            >
              View Work
              <ArrowDown className="ml-2 h-4 w-4 group-hover:translate-y-1 transition-transform duration-fast" />
            </Button>
            
            <Button 
              variant="outline" 
              size="lg"
              onClick={downloadCV}
              className="group hover:bg-brand/5 hover:border-brand/50 transition-all duration-normal"
            >
              <Download className="mr-2 h-4 w-4 group-hover:scale-110 transition-transform duration-fast" />
              Download CV
            </Button>
          </div>

          {/* Social Links */}
          <div className="flex justify-center space-x-6 pt-8 animate-fade-in" style={{ animationDelay: "1s", animationFillMode: "both" }}>
            <a 
              href="https://github.com" 
              target="_blank" 
              rel="noopener noreferrer"
              className="text-text-muted hover:text-brand transition-all duration-normal hover-scale hover:shadow-md"
            >
              <ExternalLink className="h-5 w-5" />
              <span className="sr-only">GitHub</span>
            </a>
            <a 
              href="https://linkedin.com" 
              target="_blank" 
              rel="noopener noreferrer"
              className="text-text-muted hover:text-brand transition-all duration-normal hover-scale hover:shadow-md"
            >
              <ExternalLink className="h-5 w-5" />
              <span className="sr-only">LinkedIn</span>
            </a>
            <a 
              href="mailto:akshith@example.com"
              className="text-text-muted hover:text-brand transition-all duration-normal hover-scale hover:shadow-md"
            >
              <ExternalLink className="h-5 w-5" />
              <span className="sr-only">Email</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}