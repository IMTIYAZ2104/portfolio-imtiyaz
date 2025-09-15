import { Download, Github, Linkedin, Mail } from "lucide-react"
import { Button } from "@/components/ui/button"
import { SOCIAL_LINKS } from "@/lib/link-utils"

export function Footer() {
  const currentYear = new Date().getFullYear()

  const downloadCV = () => {
    window.open(SOCIAL_LINKS.resumeDownload, '_blank')
  }

  return (
    <footer className="border-t border-border bg-background">
      <div className="container py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-center">
          {/* Brand */}
          <div className="space-y-2">
            <div className="font-mono text-2xl font-bold text-text-primary">AM</div>
            <p className="text-text-secondary text-sm">
              Building clean, fast MERN experiences that scale.
            </p>
          </div>

          {/* Social Links */}
          <div className="flex justify-center items-center space-x-8">
            <div className="flex flex-col items-center space-y-2 group">
              <a 
                href={SOCIAL_LINKS.linkedin}
                target="_blank" 
                rel="noopener noreferrer"
                className="text-text-secondary hover:text-brand transition-colors duration-normal p-2 rounded-lg hover:bg-brand/5 min-h-[44px] min-w-[44px] flex items-center justify-center"
                aria-label="LinkedIn Profile"
              >
                <Linkedin className="h-6 w-6" />
              </a>
              <span className="text-xs text-text-muted group-hover:text-text-secondary transition-colors">LinkedIn</span>
            </div>
            
            <div className="flex flex-col items-center space-y-2 group">
              <a 
                href={SOCIAL_LINKS.github}
                target="_blank" 
                rel="noopener noreferrer"
                className="text-text-secondary hover:text-brand transition-colors duration-normal p-2 rounded-lg hover:bg-brand/5 min-h-[44px] min-w-[44px] flex items-center justify-center"
                aria-label="GitHub Profile"
              >
                <Github className="h-6 w-6" />
              </a>
              <span className="text-xs text-text-muted group-hover:text-text-secondary transition-colors">GitHub</span>
            </div>
            
            <div className="flex flex-col items-center space-y-2 group">
              <a 
                href={SOCIAL_LINKS.email}
                className="text-text-secondary hover:text-brand transition-colors duration-normal p-2 rounded-lg hover:bg-brand/5 min-h-[44px] min-w-[44px] flex items-center justify-center"
                aria-label="Email"
              >
                <Mail className="h-6 w-6" />
              </a>
              <span className="text-xs text-text-muted group-hover:text-text-secondary transition-colors">Email</span>
            </div>
          </div>

          {/* Resume Download */}
          <div className="flex justify-center md:justify-end">
            <Button 
              variant="outline" 
              size="sm"
              onClick={downloadCV}
              className="group min-h-[44px]"
              aria-label="Download Resume PDF"
            >
              <Download className="mr-2 h-4 w-4 group-hover:scale-110 transition-transform duration-fast" />
              Resume PDF
            </Button>
          </div>
        </div>

        <div className="mt-8 pt-8 border-t border-border text-center">
          <p className="text-text-muted text-sm">
            © {currentYear} Akshith Macharla. Built with React, Vite & Tailwind CSS.
          </p>
        </div>
      </div>
    </footer>
  )
}