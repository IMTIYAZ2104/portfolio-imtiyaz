import { ThemeToggle } from "./theme-toggle"
import { Button } from "@/components/ui/button"
import { Download, Github, Linkedin, Mail } from "lucide-react"
import { SOCIAL_LINKS } from "@/lib/link-utils"

export function Navigation() {
  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId)
    if (element) {
      element.scrollIntoView({ behavior: "smooth" })
    }
  }

  const downloadCV = () => {
    window.open(SOCIAL_LINKS.resumeDownload, '_blank')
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

        <div className="flex items-center space-x-2 lg:space-x-4">
          {/* Social Icons - Always visible on larger screens */}
          <div className="hidden md:flex items-center space-x-1">
            <Button
              variant="ghost"
              size="sm"
              asChild
              className="w-10 h-10"
              aria-label="LinkedIn Profile"
            >
              <a href={SOCIAL_LINKS.linkedin} target="_blank" rel="noopener noreferrer">
                <Linkedin className="h-4 w-4" />
              </a>
            </Button>
            
            <Button
              variant="ghost"
              size="sm"
              asChild
              className="w-10 h-10"
              aria-label="GitHub Profile"
            >
              <a href={SOCIAL_LINKS.github} target="_blank" rel="noopener noreferrer">
                <Github className="h-4 w-4" />
              </a>
            </Button>
            
            <Button
              variant="ghost"
              size="sm"
              asChild
              className="w-10 h-10"
              aria-label="Email"
            >
              <a href={SOCIAL_LINKS.email}>
                <Mail className="h-4 w-4" />
              </a>
            </Button>
          </div>

          {/* Download Resume Button */}
          <Button
            variant="outline"
            size="sm"
            onClick={downloadCV}
            className="hidden sm:inline-flex min-h-[44px]"
            aria-label="Download Resume"
          >
            <Download className="h-4 w-4 mr-2" />
            Download Resume
          </Button>
          
          <ThemeToggle />
        </div>
      </div>
    </nav>
  )
}