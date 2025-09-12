import { Award, Target, Zap } from "lucide-react"

const principles = [
  {
    icon: Target,
    title: "Clarity over clutter",
    description: "Clean, purposeful interfaces that guide users naturally toward their goals."
  },
  {
    icon: Zap,
    title: "Progressive enhancement", 
    description: "Building resilient experiences that work for everyone, everywhere."
  },
  {
    icon: Award,
    title: "Measurable outcomes",
    description: "Every feature shipped should move the needle on key metrics that matter."
  }
]

const certifications = [
  { name: "Scaler React Bootcamp", org: "Scaler Academy" },
  { name: "Full Stack Development", org: "Simplilearn" },
  { name: "JavaScript (Advanced)", org: "HackerRank" },
  { name: "React (Advanced)", org: "HackerRank" }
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
            Building the bridge between great design and reliable code.
          </p>
        </div>

        <div className="max-w-4xl mx-auto space-y-16">
          {/* Bio */}
          <div className="text-center space-y-6 animate-fade-up">
            <p className="text-xl text-text-primary leading-relaxed">
              I'm a MERN developer blending clean design with efficient code to craft responsive, 
              user-friendly web apps. I care about performance, accessibility, and shipping features 
              that move the needle.
            </p>
            
            <div className="text-text-secondary">
              <strong className="text-text-primary">Process:</strong> Discover → Design → Deliver
            </div>
          </div>

          {/* Principles */}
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

          {/* Certifications */}
          <div className="animate-fade-up" style={{ animationDelay: "400ms" }}>
            <h3 className="text-2xl font-semibold text-text-primary mb-8 text-center">
              Certifications & Achievements
            </h3>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-3xl mx-auto">
              {certifications.map((cert, index) => (
                <div 
                  key={cert.name}
                  className="flex items-center space-x-4 p-4 bg-card border border-card-border rounded-lg hover:shadow-md transition-shadow duration-normal"
                >
                  <div className="flex-shrink-0 w-2 h-2 bg-brand rounded-full"></div>
                  <div>
                    <div className="font-medium text-text-primary">{cert.name}</div>
                    <div className="text-sm text-text-secondary">{cert.org}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Testimonial */}
          <div className="bg-card border border-card-border rounded-xl p-8 text-center animate-fade-up" style={{ animationDelay: "600ms" }}>
            <blockquote className="text-xl text-text-primary leading-relaxed mb-6">
              "Akshith brings a rare mix of design sensitivity and engineering discipline. 
              He iterates fast, communicates clearly, and ships with measurable improvements."
            </blockquote>
            <cite className="text-text-secondary font-medium">
              — Development Team Lead, LearnFlu
            </cite>
          </div>
        </div>
      </div>
    </section>
  )
}