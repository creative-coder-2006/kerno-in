import { CheckCircle2, ClipboardList, Code2, Rocket, Search, Wrench } from "lucide-react"

const steps = [
  {
    icon: Search,
    title: "Discovery & Assessment",
    description: "We begin by deeply understanding your business, challenges, and goals through detailed consultations and process mapping.",
    details: [
      "Initial consultation to discuss your needs and vision",
      "Detailed analysis of current workflows and pain points",
      "Technical infrastructure evaluation",
      "Feasibility assessment and opportunity prioritization",
    ],
  },
  {
    icon: ClipboardList,
    title: "Strategy & Design",
    description: "Based on our findings, we architect a comprehensive solution tailored to your requirements with detailed implementation plans.",
    details: [
      "Solution architecture design with scalability in mind",
      "Technology stack selection and justification",
      "User experience and interaction flow design",
      "Transparent cost estimation and ROI projections",
    ],
  },
  {
    icon: Code2,
    title: "Development & Integration",
    description: "Our team builds your AI automation system using best practices and modern development methodologies.",
    details: [
      "Agile development with regular progress updates",
      "Integration with your existing systems and tools",
      "Comprehensive testing including edge cases",
      "Detailed documentation for future maintenance",
    ],
  },
  {
    icon: CheckCircle2,
    title: "Testing & Refinement",
    description: "Extensive testing to ensure flawless operation, with your team involved in user acceptance testing.",
    details: [
      "Functional and load testing",
      "Security testing and vulnerability assessment",
      "User acceptance testing with your team",
      "Iterative refinement based on feedback",
    ],
  },
  {
    icon: Rocket,
    title: "Deployment & Training",
    description: "Smooth deployment with minimal disruption and comprehensive training for your team.",
    details: [
      "Phased rollout strategy to minimize risk",
      "Comprehensive team training sessions",
      "User documentation and quick-start guides",
      "Go-live support for immediate questions",
    ],
  },
  {
    icon: Wrench,
    title: "Support & Optimization",
    description: "Ongoing support, performance monitoring, and continuous optimization for maximum value.",
    details: [
      "Dedicated support channels for quick resolution",
      "Performance monitoring and proactive maintenance",
      "Regular optimization based on usage patterns",
      "Quarterly review meetings for improvements",
    ],
  },
]

export function Process() {
  return (
    <section id="process" className="py-20 sm:py-28 bg-card">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl lg:text-center">
          <p className="text-base font-semibold text-primary">Process</p>
          <h2 className="mt-2 text-3xl font-bold tracking-tight text-foreground sm:text-4xl text-balance">
            Our Established Framework
          </h2>
          <p className="mt-6 text-lg leading-8 text-muted-foreground">
            A systematic approach that ensures successful delivery and long-term success.
          </p>
        </div>

        <div className="mx-auto mt-16 max-w-5xl">
          <div className="relative">
            {/* Vertical line for desktop */}
            <div className="hidden md:block absolute left-1/2 top-0 bottom-0 w-0.5 bg-border -translate-x-1/2" />
            
            <div className="space-y-12">
              {steps.map((step, index) => (
                <div key={step.title} className={`relative flex flex-col md:flex-row gap-8 ${index % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'}`}>
                  {/* Content */}
                  <div className="flex-1">
                    <div className={`rounded-2xl bg-background p-6 border border-border ${index % 2 === 0 ? 'md:mr-8' : 'md:ml-8'} text-left`}>
                      <div className="flex items-center gap-3 mb-4">
                        <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary text-primary-foreground text-sm font-bold">
                          {index + 1}
                        </div>
                        <h3 className="text-xl font-semibold text-foreground">{step.title}</h3>
                      </div>
                      <p className="text-muted-foreground mb-4">{step.description}</p>
                      <ul className="space-y-2 text-left">
                        {step.details.map((detail) => (
                          <li key={detail} className="text-sm text-muted-foreground flex items-start gap-2">
                            <span className="text-primary">•</span>
                            {detail}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                  
                  {/* Icon in the middle for desktop */}
                  <div className="hidden md:flex absolute left-1/2 -translate-x-1/2 h-12 w-12 items-center justify-center rounded-full bg-primary/10 border-4 border-background">
                    <step.icon className="h-5 w-5 text-primary" />
                  </div>
                  
                  {/* Empty space for alternating layout */}
                  <div className="hidden md:block flex-1" />
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
