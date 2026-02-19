import { Bot, Brain, Database, Headphones, Lightbulb, Workflow } from "lucide-react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"

const services = [
  {
    icon: Workflow,
    title: "n8n Workflow Automation",
    description: "Transform complex, multi-step business processes into seamless automated workflows.",
    features: [
      "Multi-platform integrations connecting CRMs, databases, and APIs",
      "Intelligent data synchronization across platforms",
      "Scheduled automation for reports and notifications",
      "Error-handling workflows with automatic fallbacks",
    ],
    benefits: ["Reduce operational costs by up to 70%", "Eliminate human error in repetitive tasks", "Scale operations without adding headcount"],
  },
  {
    icon: Bot,
    title: "Agentic AI Development",
    description: "Build autonomous AI agents that can reason, make decisions, and take actions on behalf of your business.",
    features: [
      "Goal-oriented AI agents that complete tasks from start to finish",
      "Multi-agent systems for collaborative complex workflows",
      "Self-improving agents that learn from outcomes",
      "Agents with tool-use capabilities for databases and APIs",
    ],
    benefits: ["Automate complex decision-making processes", "24/7 intelligent assistance", "Continuously improve through learning"],
  },
  {
    icon: Database,
    title: "RAG Systems",
    description: "Give your AI access to your proprietary knowledge base for accurate, contextual responses.",
    features: [
      "Custom knowledge bases with intelligent document processing",
      "Vector database implementations for fast retrieval",
      "Hybrid search combining semantic and keyword-based retrieval",
      "Secure, private RAG systems with access controls",
    ],
    benefits: ["Instant access to organizational knowledge", "Reduce information search time by 80%", "Maintain data privacy and security"],
  },
  {
    icon: Headphones,
    title: "Voice AI Agents",
    description: "Deploy intelligent voice agents for customer inquiries, lead qualification, and support.",
    features: [
      "Inbound and outbound voice agents",
      "Multi-language voice systems with accent adaptation",
      "Real-time sentiment analysis and conversation routing",
      "Integration with CRM and ticketing systems",
    ],
    benefits: ["Handle unlimited concurrent calls", "Reduce customer wait times to zero", "Operate 24/7 without downtime"],
  },
  {
    icon: Lightbulb,
    title: "Custom AI Solutions",
    description: "Bespoke AI systems precisely matched to your unique requirements and objectives.",
    features: [
      "Predictive analytics for forecasting and planning",
      "Computer vision for quality control and monitoring",
      "Natural language processing for document analysis",
      "Recommendation engines for personalization",
    ],
    benefits: ["Solutions designed specifically for your use case", "Full ownership of custom models", "Competitive advantages through proprietary AI"],
  },
  {
    icon: Brain,
    title: "AI Integration & Consulting",
    description: "Strategic consulting to identify high-impact automation opportunities and guide implementation.",
    features: [
      "AI readiness assessments",
      "Process audits to identify automation opportunities",
      "ROI analysis and business case development",
      "Implementation roadmaps with phased rollout plans",
    ],
    benefits: ["Make informed decisions about AI investments", "Avoid costly mistakes and false starts", "Maximize return on AI initiatives"],
  },
]

export function Services() {
  return (
    <section id="services" className="py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl lg:text-center">
          <p className="text-base font-semibold text-primary">Services</p>
          <h2 className="mt-2 text-3xl font-bold tracking-tight text-foreground sm:text-4xl text-balance">
            Comprehensive AI Automation Solutions
          </h2>
          <p className="mt-6 text-lg leading-8 text-muted-foreground">
            From workflow automation to voice AI agents, we offer end-to-end solutions to transform your business operations.
          </p>
        </div>

        <div className="mx-auto mt-16 grid max-w-6xl gap-8 md:grid-cols-2 lg:grid-cols-3">
          {services.map((service) => (
            <Card key={service.title} className="border-border hover:border-primary/50 transition-colors">
              <CardHeader>
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10 mb-4">
                  <service.icon className="h-6 w-6 text-primary" aria-hidden="true" />
                </div>
                <CardTitle className="text-xl">{service.title}</CardTitle>
                <CardDescription>{service.description}</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div>
                    <h4 className="text-sm font-semibold text-foreground mb-2">What We Build:</h4>
                    <ul className="space-y-1">
                      {service.features.map((feature) => (
                        <li key={feature} className="text-sm text-muted-foreground flex items-start gap-2">
                          <span className="text-primary mt-1">•</span>
                          {feature}
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div>
                    <h4 className="text-sm font-semibold text-foreground mb-2">Benefits:</h4>
                    <ul className="space-y-1">
                      {service.benefits.map((benefit) => (
                        <li key={benefit} className="text-sm text-secondary-foreground flex items-start gap-2">
                          <span className="text-accent mt-1">✓</span>
                          {benefit}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
