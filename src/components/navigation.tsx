import { ThemeToggle } from "./theme-toggle"
import { Button } from "@/components/ui/button"
import { Download, Github, Linkedin, Mail } from "lucide-react"
import { SOCIALS, openResume } from "@/config/socials"

export function Navigation() {
  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId)
    if (element) {
      element.scrollIntoView({ behavior: "smooth" })
    }
  }

  return (
    <nav className="fixed top-0 w-full z-50 bg-background/80 backdrop-blur-sm border-b border-border">
      <div className="container flex items-center justify-between py-4">
        {/* Logo / initials */}
        <div className="flex items-center space-x-8">
          <div className="font-mono text-lg font-medium">
            MI
          </div>
          
          {/* Desktop Nav Links */}
          <div className="hidden md:flex space-x-6">
            <button 
              onClick={() => scrollToSection("about")}
              className="text-sm font-medium text-text-secondary hover:text-text-primary transition-colors duration-normal"
            >
              About
            </button>
            <button 
              onClick={() => scrollToSection("work")}
              className="text-sm font-medium text-text-secondary hover:text-text-primary transition-colors duration-normal"
            >
              Case Studies
            </button>
            <button 
              onClick={() => scrollToSection("skills")}
              className="text-sm font-medium text-text-secondary hover:text-text-primary transition-colors duration-normal"
            >
              Skills
            </button>
            <button 
              onClick={() => scrollToSection("experience")}
              className="text-sm font-medium text-text-secondary hover:text-text-primary transition-colors duration-normal"
            >
              Experience
            </button>
            <button 
              onClick={() => scrollToSection("contact")}
              className="text-sm font-medium text-text-secondary hover:text-text-primary transition-colors duration-normal"
            >
              Contact
            </button>
          </div>
        </div>

        {/* Right-side actions */}
        <div className="flex items-center space-x-2 lg:space-x-4">
          {/* Social Icons */}
          <div className="hidden md:flex items-center space-x-1">
            <Button
              variant="ghost"
              size="sm"
              asChild
              className="min-touch"
              aria-label="LinkedIn Profile"
            >
              <a href={SOCIALS.linkedIn} target="_blank" rel="noopener noreferrer">
                <Linkedin className="h-5 w-5" />
              </a>
            </Button>

            {SOCIALS.github && (
              <Button
                variant="ghost"
                size="sm"
                asChild
                className="min-touch"
                aria-label="GitHub Profile"
              >
                <a href={SOCIALS.github} target="_blank" rel="noopener noreferrer">
                  <Github className="h-5 w-5" />
                </a>
              </Button>
            )}
            
            <Button
              variant="ghost"
              size="sm"
              asChild
              className="min-touch"
              aria-label="Email Mohammed Imtiyaz"
            >
              <a href={SOCIALS.email}>
                <Mail className="h-5 w-5" />
              </a>
            </Button>
          </div>

          {/* Download Resume */}
          <Button
            variant="outline"
            size="sm"
            onClick={openResume}
            className="hidden sm:inline-flex min-touch"
            aria-label="Download Mohammed Imtiyaz's resume"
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