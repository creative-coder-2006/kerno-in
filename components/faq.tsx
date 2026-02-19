import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion"

const faqs = [
  {
    category: "General Questions",
    questions: [
      {
        question: "What is AI automation?",
        answer: "AI automation combines artificial intelligence with workflow automation to create systems that can understand, reason, and take actions autonomously. Unlike traditional automation that follows rigid rules, AI automation can handle complex, nuanced scenarios requiring judgment, adaptation, and continuous learning.",
      },
      {
        question: "How is kerno.in different from other automation agencies?",
        answer: "kerno.in specializes in cutting-edge AI technologies like agentic AI, RAG systems, and voice agents—not just simple workflow automation. We focus on building intelligent systems that can reason, learn, and adapt, going far beyond basic \"if-this-then-that\" automation. Our deep technical expertise and commitment to custom solutions ensure you get systems precisely matched to your needs.",
      },
      {
        question: "Do you work with businesses in my industry?",
        answer: "Yes. Our AI automation solutions are industry-agnostic and highly customizable. We've designed our approach to adapt to any sector's unique requirements, compliance needs, and workflows. Whether you're in healthcare, finance, e-commerce, or any other industry, we can build solutions that work for you.",
      },
      {
        question: "What size businesses do you work with?",
        answer: "We work with businesses of all sizes—from startups looking to scale efficiently to established enterprises seeking digital transformation. Our solutions are designed to scale with your growth, and we tailor our approach to your budget and objectives.",
      },
    ],
  },
  {
    category: "Implementation Questions",
    questions: [
      {
        question: "How long does it take to implement an AI automation solution?",
        answer: "Timeline varies based on project complexity: Simple workflow automations: 1-2 weeks. Medium complexity (RAG systems, chatbots): 2-4 weeks. Complex agentic AI or voice systems: 2-4 weeks. Enterprise-wide transformations: 3-6 months. We provide detailed timelines during the strategy phase.",
      },
      {
        question: "Will I need to replace my existing systems?",
        answer: "No. Our solutions are designed to integrate with your existing technology stack. We build bridges between systems, enhancing what you already have rather than requiring costly replacements. Our integrations work with most popular CRMs, databases, communication platforms, and business applications.",
      },
      {
        question: "Do I need technical expertise on my team?",
        answer: "No. We handle all technical aspects and provide comprehensive training so your team can use the systems confidently. We also provide clear documentation and ongoing support. If you have technical team members, we're happy to collaborate and provide knowledge transfer.",
      },
    ],
  },
  {
    category: "Technology Questions",
    questions: [
      {
        question: "What is n8n and why do you use it?",
        answer: "n8n is a powerful, flexible workflow automation platform that allows us to build sophisticated integrations between hundreds of applications and services. We use it because it offers extensive customization, self-hosting capabilities for security, and the flexibility to create exactly the workflows you need—not just pre-built templates.",
      },
      {
        question: "What are agentic AI systems?",
        answer: "Agentic AI systems are autonomous AI agents that can plan, reason, use tools, and execute multi-step tasks to achieve goals. Unlike simple chatbots that respond to single queries, agentic AI can break down complex objectives, make decisions, interact with external systems, and work persistently until tasks are completed.",
      },
      {
        question: "Is my data secure?",
        answer: "Absolutely. We implement enterprise-grade security measures including encryption, access controls, secure authentication, and compliance with relevant regulations. We can deploy solutions on-premise or in private cloud environments for maximum data privacy. Your data remains yours and is never shared or used for training public models.",
      },
    ],
  },
  {
    category: "Business Questions",
    questions: [
      {
        question: "How much does AI automation cost?",
        answer: "Investment varies based on project scope, complexity, and requirements. Simple automations might start at a few thousand dollars, while comprehensive enterprise solutions require larger investments. We provide transparent pricing and detailed ROI analysis during the strategy phase. Most clients see positive ROI within 3-6 months.",
      },
      {
        question: "What kind of ROI can I expect?",
        answer: "ROI varies by use case, but common benefits include: 60-90% reduction in manual processing time, 50-80% decrease in operational costs for automated tasks, 3-5x improvement in response times, 24/7 availability without additional staffing, and elimination of human error in repetitive tasks.",
      },
      {
        question: "Do you offer ongoing support and maintenance?",
        answer: "Yes. We offer flexible support packages including monitoring, maintenance, updates, and optimization. Most clients choose ongoing partnerships to ensure their systems continue performing optimally and evolve with their business needs.",
      },
    ],
  },
]

export function FAQ() {
  return (
    <section id="faq" className="py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl lg:text-center">
          <p className="text-base font-semibold text-primary">FAQ</p>
          <h2 className="mt-2 text-3xl font-bold tracking-tight text-foreground sm:text-4xl text-balance">
            Frequently Asked Questions
          </h2>
          <p className="mt-6 text-lg leading-8 text-muted-foreground">
            Find answers to common questions about our AI automation services.
          </p>
        </div>

        <div className="mx-auto mt-16 max-w-4xl space-y-12">
          {faqs.map((section) => (
            <div key={section.category}>
              <h3 className="text-xl font-semibold text-foreground mb-4">{section.category}</h3>
              <Accordion type="single" collapsible className="space-y-3">
                {section.questions.map((faq, index) => (
                  <AccordionItem key={index} value={`${section.category}-${index}`} className="border border-border rounded-xl px-6 bg-card">
                    <AccordionTrigger className="hover:no-underline py-4 text-left">
                      <span className="font-medium text-foreground">{faq.question}</span>
                    </AccordionTrigger>
                    <AccordionContent className="pb-4 text-muted-foreground">
                      {faq.answer}
                    </AccordionContent>
                  </AccordionItem>
                ))}
              </Accordion>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
