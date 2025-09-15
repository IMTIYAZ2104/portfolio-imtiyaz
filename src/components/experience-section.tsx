import { Badge } from "@/components/ui/badge"
import { TrendingDown, TrendingUp, Zap } from "lucide-react"

export function ExperienceSection() {
  return (
    <section id="experience" className="py-24">
      <div className="container">
        <div className="text-center mb-16 animate-fade-up">
          <h2 className="text-3xl md:text-4xl font-bold text-text-primary mb-4">
            Experience & Impact
          </h2>
          <p className="text-lg text-text-secondary max-w-2xl mx-auto">
            Delivering measurable results through strategic development and optimization.
          </p>
        </div>

        <div className="max-w-3xl mx-auto">
          {/* Timeline Entry */}
          <div className="relative pl-8 pb-12 animate-fade-up">
            {/* Timeline Line */}
            <div className="absolute left-0 top-0 bottom-0 w-px bg-brand"></div>
            
            {/* Timeline Dot */}
            <div className="absolute -left-2 top-0 w-4 h-4 bg-brand rounded-full border-4 border-background"></div>

            <div className="space-y-6">
              {/* Role Header */}
              <div>
                <h3 className="text-2xl font-semibold text-text-primary mb-2">
                  Frontend Intern
                </h3>
                <div className="flex flex-col sm:flex-row sm:items-center sm:space-x-4 text-text-secondary">
                  <span className="font-medium">LearnFlu</span>
                  <span className="hidden sm:inline">•</span>
                  <span>June 2025 – August 2025</span>
                </div>
              </div>

              {/* Key Contributions */}
              <div className="space-y-4">
                <p className="text-text-secondary leading-relaxed">
                  Engineered REST endpoints & integrated Resend API alerts for improved user communication and system reliability.
                </p>

                {/* Impact Metrics */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div className="flex items-center space-x-3 p-4 bg-card border border-card-border rounded-lg">
                    <div className="flex-shrink-0">
                      <TrendingDown className="h-5 w-5 text-success" />
                    </div>
                    <div>
                      <div className="font-semibold text-success">−25%</div>
                      <div className="text-sm text-text-secondary">Request failures</div>
                    </div>
                  </div>

                  <div className="flex items-center space-x-3 p-4 bg-card border border-card-border rounded-lg">
                    <div className="flex-shrink-0">
                      <Zap className="h-5 w-5 text-brand" />
                    </div>
                    <div>
                      <div className="font-semibold text-brand">~99%</div>
                      <div className="text-sm text-text-secondary">Uptime</div>
                    </div>
                  </div>

                  <div className="flex items-center space-x-3 p-4 bg-card border border-card-border rounded-lg">
                    <div className="flex-shrink-0">
                      <TrendingUp className="h-5 w-5 text-success" />
                    </div>
                    <div>
                      <div className="font-semibold text-success">+35%</div>
                      <div className="text-sm text-text-secondary">Form completion</div>
                    </div>
                  </div>
                </div>

                {/* Technologies Used */}
                <div className="space-y-2">
                  <h4 className="font-medium text-text-primary">Technologies & Tools</h4>
                  <div className="flex flex-wrap gap-2">
                    {["React", "Node.js", "Express", "MongoDB", "Resend API", "REST APIs", "Git"].map((tech) => (
                      <Badge key={tech} variant="outline" className="text-xs">
                        {tech}
                      </Badge>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}