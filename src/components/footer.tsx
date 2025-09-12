import { Download, ExternalLink, Mail } from "lucide-react"
import { Button } from "@/components/ui/button"

export function Footer() {
  const currentYear = new Date().getFullYear()

  const downloadCV = () => {
    // This would trigger a PDF download
    alert("CV download would be triggered here")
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
          <div className="flex justify-center space-x-6">
            <a 
              href="https://github.com/akshith-macharla" 
              target="_blank" 
              rel="noopener noreferrer"
              className="text-text-secondary hover:text-brand transition-colors duration-normal"
              aria-label="GitHub Profile"
            >
              <ExternalLink className="h-5 w-5" />
            </a>
            <a 
              href="https://linkedin.com/in/akshith-macharla" 
              target="_blank" 
              rel="noopener noreferrer"
              className="text-text-secondary hover:text-brand transition-colors duration-normal"
              aria-label="LinkedIn Profile"
            >
              <ExternalLink className="h-5 w-5" />
            </a>
            <a 
              href="mailto:akshith@example.com"
              className="text-text-secondary hover:text-brand transition-colors duration-normal"
              aria-label="Email"
            >
              <Mail className="h-5 w-5" />
            </a>
          </div>

          {/* Resume Download */}
          <div className="flex justify-center md:justify-end">
            <Button 
              variant="outline" 
              size="sm"
              onClick={downloadCV}
              className="group"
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