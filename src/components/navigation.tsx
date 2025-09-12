import { ThemeToggle } from "./theme-toggle"
import { Button } from "@/components/ui/button"
import { Download, ExternalLink } from "lucide-react"

export function Navigation() {
  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId)
    if (element) {
      element.scrollIntoView({ behavior: "smooth" })
    }
  }

  const downloadCV = () => {
    // This would trigger a PDF download
    // For now, we'll just show an alert
    alert("CV download would be triggered here")
  }

  return (
    <nav className="fixed top-0 w-full z-50 bg-background/80 backdrop-blur-sm border-b border-border">
      <div className="container flex items-center justify-between py-4">
        <div className="flex items-center space-x-8">
          <div className="font-mono text-lg font-medium">
            AM
          </div>
          
          <div className="hidden md:flex space-x-6">
            <button 
              onClick={() => scrollToSection("work")}
              className="text-sm font-medium text-text-secondary hover:text-text-primary transition-colors duration-normal"
            >
              Work
            </button>
            <button 
              onClick={() => scrollToSection("experience")}
              className="text-sm font-medium text-text-secondary hover:text-text-primary transition-colors duration-normal"
            >
              Experience
            </button>
            <button 
              onClick={() => scrollToSection("skills")}
              className="text-sm font-medium text-text-secondary hover:text-text-primary transition-colors duration-normal"
            >
              Skills
            </button>
            <button 
              onClick={() => scrollToSection("about")}
              className="text-sm font-medium text-text-secondary hover:text-text-primary transition-colors duration-normal"
            >
              About
            </button>
            <button 
              onClick={() => scrollToSection("contact")}
              className="text-sm font-medium text-text-secondary hover:text-text-primary transition-colors duration-normal"
            >
              Contact
            </button>
          </div>
        </div>

        <div className="flex items-center space-x-4">
          <Button
            variant="ghost"
            size="sm"
            onClick={downloadCV}
            className="hidden sm:inline-flex"
          >
            <Download className="h-4 w-4 mr-2" />
            CV
          </Button>
          
          <Button
            variant="ghost"
            size="sm"
            asChild
            className="hidden sm:inline-flex"
          >
            <a href="https://github.com" target="_blank" rel="noopener noreferrer">
              <ExternalLink className="h-4 w-4 mr-2" />
              GitHub
            </a>
          </Button>
          
          <ThemeToggle />
        </div>
      </div>
    </nav>
  )
}