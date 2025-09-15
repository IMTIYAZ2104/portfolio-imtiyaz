import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { ExternalLink, TrendingUp, Github } from "lucide-react"
import { PROJECTS, assertProjectLink } from "@/config/socials"

const projects = [
  {
    id: "contact-form",
    title: "Contact Form",
    description: "Full-stack contact form with real-time validation, email notifications, and comprehensive error handling.",
    tags: ["React", "Tailwind", "Node/Express", "MongoDB", "Resend", "Netlify", "Render"],
    metrics: [
      { label: "Form completion", value: "+35%" },
      { label: "Request failures", value: "−25%" },
      { label: "Uptime", value: "99%" }
    ],
    demo: PROJECTS.contactForm.demo,
    github: PROJECTS.contactForm.github
  },
  {
    id: "sprintboard",
    title: "SprintBoard",
    description: "Interactive landing page showcasing a Kanban board application with 3D preview and optimized performance.",
    tags: ["React", "Tailwind", "Netlify", "3D preview"],
    metrics: [
      { label: "Lighthouse score", value: "95/100" },
      { label: "Demo engagement", value: "+30%" },
      { label: "Load time", value: "<1.5s" }
    ],
    demo: PROJECTS.sprintBoard.demo,
    github: PROJECTS.sprintBoard.github
  },
  {
    id: "edufun",
    title: "EduFun",
    description: "Responsive educational platform landing page with consistent branding and cross-browser compatibility.",
    tags: ["HTML5", "CSS3"],
    metrics: [
      { label: "Cross-browser", value: "✓" },
      { label: "Responsive", value: "✓" },
      { label: "Branding", value: "✓" }
    ],
    demo: PROJECTS.eduFun.demo,
    github: PROJECTS.eduFun.github
  }
] as const

export function WorkSection() {
  const handleLinkClick = (url: string, type: 'demo' | 'github', projectTitle: string) => {
    if (!url || url === '#') {
      console.warn(`Missing ${type} link for ${projectTitle}`)
      return
    }
    window.open(url, '_blank', 'noopener,noreferrer')
  }

  const isLinkAvailable = (url: string) => url && url !== '#' && url.trim() !== ''

  return (
    <section id="work" className="py-16 sm:py-20 lg:py-24 bg-muted/30">
      <div className="container">
        <div className="text-center mb-12 lg:mb-16 animate-fade-up">
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-text-primary mb-4">
            Selected Work
          </h2>
          <p className="text-base sm:text-lg text-text-secondary max-w-2xl mx-auto px-4">
            Real projects showcasing impact-driven development with measurable outcomes.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {projects.map((project, index) => (
            <Card 
              key={project.id} 
              className="group hover:shadow-lg transition-all duration-normal hover:-translate-y-1 animate-fade-up h-full flex flex-col"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <CardHeader className="flex-shrink-0">
                <CardTitle className="text-lg sm:text-xl font-semibold group-hover:text-brand transition-colors duration-normal">
                  {project.title}
                </CardTitle>
                <p className="text-text-secondary leading-relaxed text-sm sm:text-base">
                  {project.description}
                </p>
              </CardHeader>

              <CardContent className="space-y-4 flex-grow">
                {/* Tags */}
                <div className="flex flex-wrap gap-2">
                  {project.tags.map((tag) => (
                    <Badge key={tag} variant="secondary" className="text-xs">
                      {tag}
                    </Badge>
                  ))}
                </div>

                {/* Metrics */}
                <div className="space-y-2">
                  {project.metrics.map((metric, i) => (
                    <div key={i} className="flex items-center justify-between text-sm">
                      <span className="text-text-secondary">{metric.label}</span>
                      <span className="font-medium text-brand flex items-center">
                        <TrendingUp className="h-3 w-3 mr-1" />
                        {metric.value}
                      </span>
                    </div>
                  ))}
                </div>
              </CardContent>

              <CardFooter className="pt-4 flex-shrink-0">
                <div className="flex flex-col sm:flex-row gap-2 w-full">
                  {isLinkAvailable(project.demo) && (
                    <Button 
                      size="sm"
                      className="group flex-1 min-touch"
                      onClick={() => handleLinkClick(project.demo, 'demo', project.title)}
                      aria-label={`View live demo of ${project.title}`}
                    >
                      Live Demo
                      <ExternalLink className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform duration-fast" />
                    </Button>
                  )}
                  {isLinkAvailable(project.github) && (
                    <Button 
                      variant="outline" 
                      size="sm"
                      className="group flex-1 min-touch"
                      onClick={() => handleLinkClick(project.github, 'github', project.title)}
                      aria-label={`View GitHub repository for ${project.title}`}
                    >
                      <Github className="mr-2 h-4 w-4 group-hover:scale-110 transition-transform duration-fast" />
                      GitHub
                    </Button>
                  )}
                </div>
              </CardFooter>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}