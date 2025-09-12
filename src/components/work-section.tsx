import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { ExternalLink, TrendingUp } from "lucide-react"

const projects = [
  {
    id: "contact-form",
    title: "Contact Form (MERN)",
    description: "Full-stack contact form with real-time validation, email notifications, and comprehensive error handling.",
    tags: ["React", "Tailwind", "Node/Express", "MongoDB", "Resend", "Netlify", "Render"],
    metrics: [
      { label: "Form completion", value: "+35%" },
      { label: "Request failures", value: "−25%" },
      { label: "Uptime", value: "99%" }
    ],
    link: "/case-studies/contact-form"
  },
  {
    id: "sprintboard",
    title: "SprintBoard (Kanban Landing)",
    description: "Interactive landing page showcasing a Kanban board application with 3D preview and optimized performance.",
    tags: ["React", "Tailwind", "Netlify", "3D preview"],
    metrics: [
      { label: "Lighthouse score", value: "95/100" },
      { label: "Demo engagement", value: "+30%" },
      { label: "Load time", value: "<1.5s" }
    ],
    link: "/case-studies/sprintboard"
  },
  {
    id: "edufun",
    title: "EduFun (Landing Page)",
    description: "Responsive educational platform landing page with consistent branding and cross-browser compatibility.",
    tags: ["HTML5", "CSS3"],
    metrics: [
      { label: "Cross-browser", value: "✓" },
      { label: "Responsive", value: "✓" },
      { label: "Branding", value: "✓" }
    ],
    link: "/case-studies/edufun"
  }
]

export function WorkSection() {
  return (
    <section id="work" className="py-24 bg-muted/30">
      <div className="container">
        <div className="text-center mb-16 animate-fade-up">
          <h2 className="text-3xl md:text-4xl font-bold text-text-primary mb-4">
            Selected Work
          </h2>
          <p className="text-lg text-text-secondary max-w-2xl mx-auto">
            Case studies showcasing impact-driven development with measurable outcomes.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <Card 
              key={project.id} 
              className="group hover:shadow-lg transition-all duration-normal hover:-translate-y-1 animate-fade-up"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <CardHeader>
                <CardTitle className="text-xl font-semibold group-hover:text-brand transition-colors duration-normal">
                  {project.title}
                </CardTitle>
                <p className="text-text-secondary leading-relaxed">
                  {project.description}
                </p>
              </CardHeader>

              <CardContent className="space-y-4">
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

              <CardFooter>
                <Button 
                  variant="outline" 
                  className="w-full group"
                  onClick={() => alert(`Navigate to ${project.link}`)}
                >
                  Read Case Study
                  <ExternalLink className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform duration-fast" />
                </Button>
              </CardFooter>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}