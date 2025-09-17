import { Award, Target, Zap } from "lucide-react"

const principles = [
  {
    icon: Target,
    title: "Business-first framing",
    description:
      "Start with the decision to be made, then design the data and modeling steps around measurable impact."
  },
  {
    icon: Zap,
    title: "Experimentation & validation",
    description:
      "Iterate quickly with baselines → ablations → tuned models, validated via CV and cost-sensitive metrics."
  },
  {
    icon: Award,
    title: "Clarity & explainability",
    description:
      "Communicate model drivers and limitations with visuals and narratives stakeholders trust."
  }
]

// Using this section for DS-relevant achievements instead of web certs.
// You can replace / add items as you like later.
const certifications = [
  { name: "MS, Data Science & Analytics (GPA 3.83)", org: "Florida Atlantic University" },
  { name: "Data Analyst — Sales Forecast +~20% accuracy", org: "Tata Consultancy Services" },
  { name: "Deep Learning & Computer Vision projects (CNNs)", org: "Graduate Coursework / Research" },
  { name: "Business Intelligence Dashboards", org: "Power BI · Tableau" }
]

export function AboutSection() {
  return (
    <section id="about" className="py-24">
      <div className="container">
        <div className="text-center mb-16 animate-fade-up">
          <h2 className="text-3xl md:text-4xl font-bold text-text-primary mb-4">
            About
          </h2>
          <p className="text-lg text-text-secondary max-w-2xl mx-auto">
            Data Scientist focused on machine learning, predictive analytics, and
            business intelligence — translating messy data into clear, actionable decisions.
          </p>
        </div>

        <div className="max-w-4xl mx-auto space-y-16">
          {/* Bio */}
          <div className="text-center space-y-6 animate-fade-up">
            <p className="text-xl text-text-primary leading-relaxed">
              I’m <strong>Mohammed Imtiyaz</strong>, a Data Scientist (MS in Data Science &amp; Analytics, FAU) and
              former Data Analyst at <strong>Tata Consultancy Services</strong>. I build predictive models and BI
              dashboards that surface the “why” behind performance — recently improving sales-forecast accuracy
              by ~20% using ML and visualization.
            </p>
            <div className="text-text-secondary">
              <strong className="text-text-primary">Process:</strong> Discover → Explore → Model → Validate → Explain
            </div>
          </div>

          {/* Principles (DS-oriented) */}
          <div className="animate-fade-up" style={{ animationDelay: "200ms" }}>
            <h3 className="text-2xl font-semibold text-text-primary mb-8 text-center">
              Core Principles
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {principles.map((principle, index) => (
                <div
                  key={principle.title}
                  className="text-center space-y-4 group"
                  style={{ animationDelay: `${300 + index * 100}ms` }}
                >
                  <div className="mx-auto w-12 h-12 bg-brand/10 rounded-lg flex items-center justify-center group-hover:bg-brand group-hover:text-brand-foreground transition-colors duration-normal">
                    <principle.icon className="h-6 w-6" />
                  </div>
                  <h4 className="text-lg font-semibold text-text-primary">
                    {principle.title}
                  </h4>
                  <p className="text-text-secondary leading-relaxed">
                    {principle.description}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Achievements / Highlights (instead of web certs) */}
          <div className="animate-fade-up" style={{ animationDelay: "400ms" }}>
            <h3 className="text-2xl font-semibold text-text-primary mb-8 text-center">
              Highlights & Achievements
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-3xl mx-auto">
              {certifications.map((cert) => (
                <div
                  key={cert.name}
                  className="flex items-center space-x-4 p-4 bg-card border border-card-border rounded-lg hover:shadow-md transition-shadow duration-normal"
                >
                  <div className="flex-shrink-0 w-2 h-2 bg-brand rounded-full" />
                  <div>
                    <div className="font-medium text-text-primary">{cert.name}</div>
                    <div className="text-sm text-text-secondary">{cert.org}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>

        </div>
      </div>
    </section>
  )
}