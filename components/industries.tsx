import { Building2, HeartPulse, Landmark, Megaphone, ShoppingCart, TrendingUp, Users, Workflow } from "lucide-react"
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion"

const industries = [
  {
    icon: Users,
    title: "Customer Service & Support",
    challenges: "High support ticket volumes, long wait times, repetitive inquiries, 24/7 coverage requirements",
    solutions: [
      "Intelligent chatbots and voice agents for common inquiries",
      "RAG-powered support systems from your knowledge base",
      "Automated ticket routing and prioritization",
      "Multi-channel support automation",
    ],
    results: "60-80% reduction in support tickets, 24/7 availability, faster response times",
  },
  {
    icon: TrendingUp,
    title: "Sales & Lead Management",
    challenges: "Manual lead qualification, slow follow-up times, inefficient CRM data entry, missed opportunities",
    solutions: [
      "AI-powered lead scoring and qualification",
      "Automated follow-up sequences with personalized messaging",
      "Voice agents for initial contact and appointment scheduling",
      "CRM automation for data enrichment",
    ],
    results: "3-5x faster lead response, 40-60% increase in qualified opportunities",
  },
  {
    icon: Workflow,
    title: "Data Processing & Analysis",
    challenges: "Manual data entry, data scattered across systems, time-consuming report generation",
    solutions: [
      "Automated data extraction from documents and forms",
      "Cross-platform data synchronization",
      "Intelligent document processing with classification",
      "Predictive analytics for forecasting",
    ],
    results: "70-90% reduction in manual data work, real-time insights",
  },
  {
    icon: Building2,
    title: "Human Resources & Recruitment",
    challenges: "High-volume resume screening, scheduling conflicts, slow hiring processes",
    solutions: [
      "AI-powered resume screening and candidate matching",
      "Automated interview scheduling",
      "Chatbots for candidate FAQs and status updates",
      "Onboarding automation for new hires",
    ],
    results: "50-70% faster time-to-hire, improved candidate experience",
  },
  {
    icon: ShoppingCart,
    title: "E-commerce & Retail",
    challenges: "Inventory management complexity, order processing bottlenecks, customer inquiry overload",
    solutions: [
      "Automated inventory tracking and reorder systems",
      "Order processing automation with multi-carrier integration",
      "AI shopping assistants for product recommendations",
      "Fraud detection systems with real-time alerts",
    ],
    results: "Improved inventory accuracy, faster order fulfillment, reduced fraud losses",
  },
  {
    icon: HeartPulse,
    title: "Healthcare & Medical Services",
    challenges: "Patient scheduling conflicts, administrative burden, medical record management",
    solutions: [
      "Intelligent appointment scheduling and reminders",
      "Patient intake automation with form processing",
      "Voice agents for appointment confirmations",
      "HIPAA-compliant document management",
    ],
    results: "Reduced no-shows, streamlined admin processes, better patient engagement",
  },
  {
    icon: Landmark,
    title: "Financial Services",
    challenges: "Document verification delays, compliance requirements, customer onboarding friction",
    solutions: [
      "Automated document verification and KYC processes",
      "Compliance monitoring with audit trail automation",
      "AI-powered financial advice chatbots",
      "Fraud detection and anomaly monitoring",
    ],
    results: "Faster onboarding, improved compliance, reduced fraud",
  },
  {
    icon: Megaphone,
    title: "Marketing & Content Operations",
    challenges: "Campaign management complexity, lead nurturing inefficiencies, performance tracking",
    solutions: [
      "Multi-channel campaign automation and orchestration",
      "Lead nurturing workflows with behavioral triggers",
      "Content scheduling and distribution automation",
      "Social media monitoring and response automation",
    ],
    results: "Consistent campaign execution, higher engagement rates, data-driven optimization",
  },
]

export function Industries() {
  return (
    <section id="industries" className="py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl lg:text-center">
          <p className="text-base font-semibold text-primary">Industries</p>
          <h2 className="mt-2 text-3xl font-bold tracking-tight text-foreground sm:text-4xl text-balance">
            Solutions for Every Industry
          </h2>
          <p className="mt-6 text-lg leading-8 text-muted-foreground">
            Our AI automation solutions are industry-agnostic and highly customizable for any sector.
          </p>
        </div>

        <div className="mx-auto mt-16 max-w-4xl">
          <Accordion type="single" collapsible className="space-y-4">
            {industries.map((industry) => (
              <AccordionItem key={industry.title} value={industry.title} className="border border-border rounded-xl px-6 bg-card">
                <AccordionTrigger className="hover:no-underline py-6">
                  <div className="flex items-center gap-4">
                    <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10">
                      <industry.icon className="h-5 w-5 text-primary" />
                    </div>
                    <span className="text-lg font-semibold text-foreground">{industry.title}</span>
                  </div>
                </AccordionTrigger>
                <AccordionContent className="pb-6">
                  <div className="space-y-4 pl-14">
                    <div>
                      <h4 className="text-sm font-semibold text-foreground mb-1">Challenges:</h4>
                      <p className="text-sm text-muted-foreground">{industry.challenges}</p>
                    </div>
                    <div>
                      <h4 className="text-sm font-semibold text-foreground mb-2">Our Solutions:</h4>
                      <ul className="space-y-1">
                        {industry.solutions.map((solution) => (
                          <li key={solution} className="text-sm text-muted-foreground flex items-start gap-2">
                            <span className="text-primary">•</span>
                            {solution}
                          </li>
                        ))}
                      </ul>
                    </div>
                    <div className="pt-2 border-t border-border">
                      <h4 className="text-sm font-semibold text-foreground mb-1">Results:</h4>
                      <p className="text-sm text-accent font-medium">{industry.results}</p>
                    </div>
                  </div>
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </div>
    </section>
  )
}
