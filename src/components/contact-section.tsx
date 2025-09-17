// ContactSection.tsx (only the handleSubmit changed to call /api/contact)
import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { useToast } from "@/hooks/use-toast"
import { Mail, Send, ExternalLink } from "lucide-react"
import { SOCIALS } from "@/config/socials"

export function ContactSection() {
  const { toast } = useToast()
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
    honeypot: ""
  })
  const [errors, setErrors] = useState<Record<string, string>>({})
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

  const validateField = (name: string, value: string) => {
    switch (name) {
      case "name":
        return value.trim() === "" ? "Name is required" : ""
      case "email":
        return !emailRegex.test(value) ? "Please enter a valid email address" : ""
      case "message":
        return value.trim() === "" ? "Message is required" : ""
      default:
        return ""
    }
  }

  const handleInputChange = (name: string, value: string) => {
    setFormData(prev => ({ ...prev, [name]: value }))
    if (errors[name]) setErrors(prev => ({ ...prev, [name]: "" }))
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()

    if (formData.honeypot) return

    const newErrors: Record<string, string> = {}
    ;(["name", "email", "message"] as const).forEach((key) => {
      const error = validateField(key, formData[key])
      if (error) newErrors[key] = error
    })

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors)
      return
    }

    setIsSubmitting(true)
    try {
      const resp = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: formData.name,
          email: formData.email,
          message: formData.message,
          honeypot: formData.honeypot
        }),
      })

      const data = await resp.json()
      if (!resp.ok || !data.ok) throw new Error(data.error || "Failed to send email")

      toast({
        title: "Message sent successfully!",
        description: "Thanks for reaching out. I'll get back to you soon.",
      })
      setFormData({ name: "", email: "", message: "", honeypot: "" })
    } catch (error) {
      toast({
        title: "Failed to send message",
        description: "Please try again or contact me directly via email.",
        variant: "destructive",
      })
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <section id="contact" className="py-24 bg-muted/30">
      <div className="container">
        <div className="text-center mb-16 animate-fade-up">
          <h2 className="text-3xl md:text-4xl font-bold text-text-primary mb-4">
            Let&apos;s Connect
          </h2>
          <p className="text-lg text-text-secondary max-w-2xl mx-auto">
            Interested in Data Science / ML / Analytics collaborations or roles? Send a message or reach me directly.
          </p>
        </div>

        <div className="max-w-4xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Contact Info */}
          <div className="space-y-8 animate-fade-up">
            <div>
              <h3 className="text-2xl font-semibold text-text-primary mb-6">
                Direct Contacts
              </h3>
              <div className="space-y-4">
                <div className="flex items-center space-x-3">
                  <Mail className="h-5 w-5 text-brand" />
                  <a
                    href={SOCIALS.email}
                    className="text-text-secondary hover:text-brand transition-colors duration-normal break-all"
                  >
                    {SOCIALS.email.replace("mailto:", "")}
                  </a>
                </div>

                <div className="flex items-center space-x-3">
                  <ExternalLink className="h-5 w-5 text-brand" />
                  <a
                    href={SOCIALS.linkedIn}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-text-secondary hover:text-brand transition-colors duration-normal break-all"
                  >
                    LinkedIn Profile
                  </a>
                </div>

                {SOCIALS.github && (
                  <div className="flex items-center space-x-3">
                    <ExternalLink className="h-5 w-5 text-brand" />
                    <a
                      href={SOCIALS.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-text-secondary hover:text-brand transition-colors duration-normal break-all"
                    >
                      GitHub Profile
                    </a>
                  </div>
                )}

                {SOCIALS.phone && (
                  <div className="flex items-center space-x-3">
                    <ExternalLink className="h-5 w-5 text-brand" />
                    <a
                      href={SOCIALS.phone}
                      className="text-text-secondary hover:text-brand transition-colors duration-normal"
                    >
                      {SOCIALS.phone.replace("tel:", "")}
                    </a>
                  </div>
                )}
              </div>
            </div>

            <div className="p-6 bg-card border border-card-border rounded-lg">
              <h4 className="font-semibold text-text-primary mb-2">Response Time</h4>
              <p className="text-text-secondary text-sm">
                I typically reply within 24 hours. For time-sensitive matters, please use email or LinkedIn.
              </p>
            </div>
          </div>

          {/* Contact Form */}
          <div className="animate-fade-up" style={{ animationDelay: "200ms" }}>
            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Honeypot field */}
              <input
                type="text"
                name="honeypot"
                value={formData.honeypot}
                onChange={(e) => handleInputChange("honeypot", e.target.value)}
                style={{ display: "none" }}
                tabIndex={-1}
                autoComplete="off"
              />

              <div className="space-y-2">
                <Label htmlFor="name">Name *</Label>
                <Input
                  id="name"
                  value={formData.name}
                  onChange={(e) => handleInputChange("name", e.target.value)}
                  className={`${
                    errors.name ? "border-destructive" : ""
                  } shadow-sm focus:shadow-md focus:ring-2 focus:ring-brand`}
                  placeholder="Your name"
                />
                {errors.name && <p className="text-destructive text-sm">{errors.name}</p>}
              </div>

              <div className="space-y-2">
                <Label htmlFor="email">Email *</Label>
                <Input
                  id="email"
                  type="email"
                  value={formData.email}
                  onChange={(e) => handleInputChange("email", e.target.value)}
                  className={`${
                    errors.email ? "border-destructive" : ""
                  } shadow-sm focus:shadow-md focus:ring-2 focus:ring-brand`}
                  placeholder="your.email@example.com"
                />
                {errors.email && <p className="text-destructive text-sm">{errors.email}</p>}
              </div>

              <div className="space-y-2">
                <Label htmlFor="message">Message *</Label>
                <Textarea
                  id="message"
                  value={formData.message}
                  onChange={(e) => handleInputChange("message", e.target.value)}
                  className={`${
                    errors.message ? "border-destructive" : ""
                  } shadow-sm focus:shadow-md focus:ring-2 focus:ring-brand`}
                  placeholder="Tell me about your project or opportunity…"
                  rows={5}
                />
                {errors.message && <p className="text-destructive text-sm">{errors.message}</p>}
              </div>

              <Button type="submit" className="w-full" disabled={isSubmitting}>
                {isSubmitting ? "Sending..." : (
                  <>
                    <Send className="mr-2 h-4 w-4" />
                    Send Message
                  </>
                )}
              </Button>

              <p className="text-xs text-text-muted text-center">
                * Required fields. Rate limit: 1 submission per minute per IP.
              </p>
            </form>
          </div>
        </div>
      </div>
    </section>
  )
}