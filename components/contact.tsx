import React from "react"
import { Calendar, Mail, ClipboardList, MessageSquare, CheckCircle2, Rocket } from "lucide-react"

const nextSteps = [
  {
    icon: ClipboardList,
    title: "We Review Your Inquiry",
    description: "Our team examines your requirements and prepares for a productive conversation.",
  },
  {
    icon: MessageSquare,
    title: "Initial Consultation",
    description: "We schedule a call to discuss your challenges, goals, and explore potential solutions.",
  },
  {
    icon: CheckCircle2,
    title: "Custom Proposal",
    description: "If there's a good fit, we provide a detailed proposal with timelines, approach, and investment.",
  },
  {
    icon: Rocket,
    title: "Project Kickoff",
    description: "Once aligned, we begin discovery and start building your AI automation solution.",
  },
]

export function Contact() {
  return (
    <section id="contact" className="py-20 sm:py-28 bg-card">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl lg:text-center">
          <p className="text-base font-semibold text-primary">Get Started</p>
          <h2 className="mt-2 text-3xl font-bold tracking-tight text-foreground sm:text-4xl text-balance">
            Ready to Transform Your Business with AI Automation?
          </h2>
          <p className="mt-6 text-lg leading-8 text-muted-foreground">
            Let's discuss how <span className="text-primary font-semibold">kerno.in</span> can help you eliminate inefficiencies, scale operations, and unlock new possibilities.
          </p>
        </div>

        <div className="mx-auto mt-16 grid max-w-7xl gap-12 lg:grid-cols-2">
          {/* JotForm Section */}
          <div className="rounded-2xl bg-background p-2 sm:p-3 border border-border overflow-hidden self-start">
            <iframe
              id="JotFormIFrame-260433960445053"
              title="Contact Form"
              src="https://form.jotform.com/260433960445053"
              style={{ minWidth: "100%", maxWidth: "100%", border: "none", overflow: "auto" }}
              className="w-full h-[1100px]"
              allowFullScreen
              allow="geolocation; microphone; camera; fullscreen"
            />
          </div>

          {/* Info Section */}
          <div className="space-y-8">
            {/* Schedule Consultation */}
            <div className="rounded-2xl bg-primary/10 p-8 border border-primary/20">
              <div className="flex items-center gap-3 mb-4">
                <Calendar className="h-6 w-6 text-primary flex-shrink-0" />
                <h3 className="text-xl font-semibold text-foreground">Schedule a Free Consultation</h3>
              </div>
              <p className="text-muted-foreground mb-4">
                Book a 30-minute strategy session to explore automation opportunities for your business. No commitment required.
              </p>
              <p className="text-sm text-muted-foreground">Available Monday-Friday, 9 AM - 6 PM IST</p>
            </div>

            {/* Contact Info */}
            <div className="rounded-2xl bg-background p-8 border border-border">
              <div className="flex items-center gap-3 mb-4">
                <Mail className="h-6 w-6 text-primary flex-shrink-0" />
                <h3 className="text-xl font-semibold text-foreground">Get in Touch</h3>
              </div>
              <p className="text-muted-foreground">
                Email: <a href="mailto:surya@kerno.in" className="text-primary hover:underline">surya@kerno.in</a>
              </p>
              <p className="text-sm text-muted-foreground mt-4">Response Time: We respond to all inquiries within 24 hours on business days.</p>
            </div>

            {/* What Happens Next */}
            <div>
              <h3 className="text-xl font-semibold text-foreground mb-6">What Happens Next?</h3>
              <div className="space-y-4">
                {nextSteps.map((step, index) => (
                  <div key={step.title} className="flex items-start gap-4">
                    <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-primary text-primary-foreground text-sm font-bold">
                      {index + 1}
                    </div>
                    <div>
                      <h4 className="font-medium text-foreground">{step.title}</h4>
                      <p className="text-sm text-muted-foreground">{step.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        <p className="mt-16 text-center text-lg text-muted-foreground">
          Your journey to intelligent automation starts with a conversation.{" "}
          <span className="text-primary font-semibold">Reach out today.</span>
        </p>
      </div>
    </section>
  )
}
