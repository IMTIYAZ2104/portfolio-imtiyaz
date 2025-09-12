import { Button } from "@/components/ui/button"
import { ArrowDown, Download, ExternalLink } from "lucide-react"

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
    <section className="min-h-screen flex items-center justify-center pt-20 pb-16">
      <div className="container max-w-4xl">
        <div className="text-center space-y-8 animate-fade-up">
          {/* Status Badge */}
          <div className="inline-flex items-center rounded-full bg-brand/10 px-4 py-2 text-sm font-medium text-brand border border-brand/20">
            <div className="w-2 h-2 bg-brand rounded-full mr-2 animate-pulse" />
            Currently exploring advanced React patterns & Node performance tuning
          </div>

          {/* Main Headline */}
          <div className="space-y-4">
            <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold tracking-tight text-text-primary">
              Building clean, fast{" "}
              <span className="text-brand">MERN experiences</span>{" "}
              that scale.
            </h1>
            
            <p className="text-xl md:text-2xl text-text-secondary max-w-3xl mx-auto leading-relaxed">
              MERN-focused developer shipping accessible, high-performance web apps with measurable impact—clean UI, reliable APIs, and rapid iteration from prototype to production.
            </p>
          </div>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center pt-8">
            <Button 
              size="lg" 
              onClick={scrollToWork}
              className="group"
            >
              View Work
              <ArrowDown className="ml-2 h-4 w-4 group-hover:translate-y-1 transition-transform duration-fast" />
            </Button>
            
            <Button 
              variant="outline" 
              size="lg"
              onClick={downloadCV}
              className="group"
            >
              <Download className="mr-2 h-4 w-4 group-hover:scale-110 transition-transform duration-fast" />
              Download CV
            </Button>
          </div>

          {/* Social Links */}
          <div className="flex justify-center space-x-6 pt-8">
            <a 
              href="https://github.com" 
              target="_blank" 
              rel="noopener noreferrer"
              className="text-text-muted hover:text-brand transition-colors duration-normal"
            >
              <ExternalLink className="h-5 w-5" />
              <span className="sr-only">GitHub</span>
            </a>
            <a 
              href="https://linkedin.com" 
              target="_blank" 
              rel="noopener noreferrer"
              className="text-text-muted hover:text-brand transition-colors duration-normal"
            >
              <ExternalLink className="h-5 w-5" />
              <span className="sr-only">LinkedIn</span>
            </a>
            <a 
              href="mailto:akshith@example.com"
              className="text-text-muted hover:text-brand transition-colors duration-normal"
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