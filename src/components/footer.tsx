import { Download, Github, Linkedin, Mail } from "lucide-react"
import { Button } from "@/components/ui/button"
import { SOCIALS, openResume } from "@/config/socials"

export function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="border-t border-border bg-background">
      <div className="container py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-center">
          {/* Brand */}
          <div className="space-y-2">
            <div className="font-mono text-2xl font-bold text-text-primary">MI</div>
            <p className="text-text-secondary text-sm">
              Leveraging data, ML, and analytics to deliver insights that drive impact.
            </p>
          </div>

          {/* Social Links */}
          <div className="flex justify-center items-center space-x-8">
            <div className="flex flex-col items-center space-y-2 group">
              <a 
                href={SOCIALS.linkedIn}
                target="_blank" 
                rel="noopener noreferrer"
                className="text-text-secondary hover:text-brand transition-colors duration-normal p-2 rounded-lg hover:bg-brand/5 min-touch flex items-center justify-center"
                aria-label="LinkedIn Profile"
              >
                <Linkedin className="h-6 w-6" />
              </a>
              <span className="text-xs text-text-muted group-hover:text-text-secondary transition-colors">LinkedIn</span>
            </div>
            
            {SOCIALS.github && (
              <div className="flex flex-col items-center space-y-2 group">
                <a 
                  href={SOCIALS.github}
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="text-text-secondary hover:text-brand transition-colors duration-normal p-2 rounded-lg hover:bg-brand/5 min-touch flex items-center justify-center"
                  aria-label="GitHub Profile"
                >
                  <Github className="h-6 w-6" />
                </a>
                <span className="text-xs text-text-muted group-hover:text-text-secondary transition-colors">GitHub</span>
              </div>
            )}
            
            <div className="flex flex-col items-center space-y-2 group">
              <a 
                href={SOCIALS.email}
                className="text-text-secondary hover:text-brand transition-colors duration-normal p-2 rounded-lg hover:bg-brand/5 min-touch flex items-center justify-center"
                aria-label="Email Mohammed Imtiyaz"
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
              onClick={openResume}
              className="group min-touch"
              aria-label="Download Mohammed Imtiyaz's resume PDF"
            >
              <Download className="mr-2 h-4 w-4 group-hover:scale-110 transition-transform duration-fast" />
              Resume PDF
            </Button>
          </div>
        </div>

     <div className="mt-8 pt-8 border-t border-border text-center space-y-1">
  <p className="text-text-muted text-sm">
    © {currentYear} Mohammed Imtiyaz. Built with{" "}
    <span className="text-red-500">❤️</span> using React, Vite & Tailwind CSS.
  </p>
  <p className="text-xs text-text-secondary">
    Portfolio crafted by{" "}
    <a
      href="https://portfolio-akshith.netlify.app"
      target="_blank"
      rel="noopener noreferrer"
      className="hover:text-brand underline underline-offset-2 transition-colors"
    >
      Akshith
    </a>
  </p>
</div>


      </div>
    </footer>
  )
}

