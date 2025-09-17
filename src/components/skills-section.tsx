import { Badge } from "@/components/ui/badge"
import { CheckCircle } from "lucide-react"

const skillCategories = [
  {
    title: "Programming & Query Languages",
    skills: ["Python", "R", "SQL", "MySQL"]
  },
  {
    title: "Machine Learning & AI",
    skills: ["Scikit-learn", "TensorFlow", "Keras", "XGBoost", "Deep Learning (CNNs)", "Reinforcement Learning"]
  },
  {
    title: "Data Analysis & Visualization",
    skills: ["Pandas", "NumPy", "Matplotlib", "Seaborn", "Power BI", "Tableau"]
  },
  {
    title: "Databases & Data Management",
    skills: ["MySQL", "Relational Databases", "Data Warehousing", "Data Mining"]
  },
  {
    title: "Business Intelligence & Analytics",
    skills: ["Predictive Analytics", "Customer Segmentation", "Sales Forecasting", "Business Intelligence Dashboards"]
  },
  {
    title: "Tools & Platforms",
    skills: ["Jupyter Notebook", "RapidMiner", "Weka", "Git/GitHub", "Excel (XLMiner)"]
  }
]

export function SkillsSection() {
  return (
    <section id="skills" className="py-24 bg-muted/30">
      <div className="container">
        <div className="text-center mb-16 animate-fade-up">
          <h2 className="text-3xl md:text-4xl font-bold text-text-primary mb-4">
            Skills & Toolkit
          </h2>
          <p className="text-lg text-text-secondary max-w-2xl mx-auto">
            Technologies and methods I use for data science, machine learning, and
            business intelligence — transforming data into actionable insights.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {skillCategories.map((category, index) => (
            <div 
              key={category.title} 
              className="space-y-4 animate-fade-up"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <h3 className="text-xl font-semibold text-text-primary flex items-center">
                <CheckCircle className="h-5 w-5 text-brand mr-2" />
                {category.title}
              </h3>
              
              <div className="flex flex-wrap gap-2">
                {category.skills.map((skill) => (
                  <Badge 
                    key={skill} 
                    variant="secondary" 
                    className="text-sm hover:bg-brand hover:text-brand-foreground transition-colors duration-normal cursor-default"
                  >
                    {skill}
                  </Badge>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Accessibility Badge (optional for DS, we can drop if irrelevant) */}
        <div className="text-center mt-12 animate-fade-up" style={{ animationDelay: "600ms" }}>
          <div className="inline-flex items-center space-x-4 p-4 bg-card border border-card-border rounded-lg">
            <CheckCircle className="h-6 w-6 text-success" />
            <div className="text-left">
              <div className="font-semibold text-text-primary">Evidence-driven</div>
              <div className="text-sm text-text-secondary">
                Committed to building data solutions that are validated, explainable, and business-impact oriented
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}