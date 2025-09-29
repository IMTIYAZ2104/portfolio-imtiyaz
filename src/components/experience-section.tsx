import { Badge } from "@/components/ui/badge"
import { TrendingUp, Zap } from "lucide-react"

export function ExperienceSection() {
  return (
    <section id="experience" className="py-24">
      <div className="container">
        <div className="text-center mb-16 animate-fade-up">
          <h2 className="text-3xl md:text-4xl font-bold text-text-primary mb-4">
            Experience & Impact
          </h2>
          <p className="text-lg text-text-secondary max-w-2xl mx-auto">
            Applying data science and analytics to deliver measurable improvements in forecasting, insights, and decision-making.
          </p>
        </div>

        <div className="max-w-3xl mx-auto space-y-16">
          {/* TCS Experience */}
          <div className="relative pl-8 pb-12 animate-fade-up">
            <div className="absolute left-0 top-0 bottom-0 w-px bg-brand"></div>
            <div className="absolute -left-2 top-0 w-4 h-4 bg-brand rounded-full border-4 border-background"></div>

            <div className="space-y-6">
              {/* Role Header */}
              <div>
                <h3 className="text-2xl font-semibold text-text-primary mb-2">
                  Data Analyst
                </h3>
                <div className="flex flex-col sm:flex-row sm:items-center sm:space-x-4 text-text-secondary">
                  <span className="font-medium">Tata Consultancy Services</span>
                  <span className="hidden sm:inline">•</span>
                  <span>2019 - 2023</span>
                </div>
              </div>

              {/* Contributions */}
              <div className="space-y-4">
                <p className="text-text-secondary leading-relaxed">
                  Designed and deployed predictive models that improved sales forecast accuracy by ~20%.
                  Developed dashboards and automated reports to enhance decision-making for business stakeholders.
                </p>

                {/* Impact Metrics */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div className="flex items-center space-x-3 p-4 bg-card border border-card-border rounded-lg">
                    <TrendingUp className="h-5 w-5 text-success" />
                    <div>
                      <div className="font-semibold text-success">+20%</div>
                      <div className="text-sm text-text-secondary">Forecast accuracy</div>
                    </div>
                  </div>

                  <div className="flex items-center space-x-3 p-4 bg-card border border-card-border rounded-lg">
                    <Zap className="h-5 w-5 text-brand" />
                    <div>
                      <div className="font-semibold text-brand">Faster</div>
                      <div className="text-sm text-text-secondary">Reporting automation</div>
                    </div>
                  </div>

                  <div className="flex items-center space-x-3 p-4 bg-card border border-card-border rounded-lg">
                    <TrendingUp className="h-5 w-5 text-success" />
                    <div>
                      <div className="font-semibold text-success">Better</div>
                      <div className="text-sm text-text-secondary">Decision insights</div>
                    </div>
                  </div>
                </div>

                {/* Tools */}
                <div className="space-y-2">
                  <h4 className="font-medium text-text-primary">Technologies & Tools</h4>
                  <div className="flex flex-wrap gap-2">
                    {["Python", "R", "SQL", "Power BI", "Tableau", "Excel", "Git"].map((tech) => (
                      <Badge key={tech} variant="outline" className="text-xs">
                        {tech}
                      </Badge>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* FAU Graduate Work */}
          <div className="relative pl-8 pb-12 animate-fade-up">
            <div className="absolute left-0 top-0 bottom-0 w-px bg-brand"></div>
            <div className="absolute -left-2 top-0 w-4 h-4 bg-brand rounded-full border-4 border-background"></div>

            <div className="space-y-6">
              <div>
                <h3 className="text-2xl font-semibold text-text-primary mb-2">
                  Graduate Research / Projects
                </h3>
                <div className="flex flex-col sm:flex-row sm:items-center sm:space-x-4 text-text-secondary">
                  <span className="font-medium">Florida Atlantic University</span>
                  <span className="hidden sm:inline">•</span>
                  <span>2023 – 2025</span>
                </div>
              </div>

              <div className="space-y-4">
                <p className="text-text-secondary leading-relaxed">
                  Conducted projects in customer segmentation, deep learning for image classification, and
                  reinforcement learning for decision-making. Focused on translating academic research into practical,
                  applied solutions.
                </p>

                <div className="space-y-2">
                  <h4 className="font-medium text-text-primary">Focus Areas</h4>
                  <div className="flex flex-wrap gap-2">
                    {["Predictive Analytics", "Deep Learning", "Reinforcement Learning", "Customer Segmentation", "Data Mining"].map((area) => (
                      <Badge key={area} variant="outline" className="text-xs">
                        {area}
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