import { Bot, Cloud, Code, Database, Lock, Mic, Workflow } from "lucide-react"

const techCategories = [
  {
    icon: Workflow,
    title: "Workflow Automation",
    description: "n8n - Our core automation platform for building sophisticated workflows with flexibility and extensive integration library.",
  },
  {
    icon: Bot,
    title: "AI & Machine Learning",
    items: [
      { name: "LLMs", tech: "OpenAI GPT-4, Claude, Google Gemini, Llama, Mistral" },
      { name: "Agentic Frameworks", tech: "LangChain, LangGraph, CrewAI, AutoGen" },
    ],
  },
  {
    icon: Mic,
    title: "Voice AI Technologies",
    items: [
      { name: "Speech-to-Text", tech: "OpenAI Whisper, Deepgram, AssemblyAI" },
      { name: "Text-to-Speech", tech: "ElevenLabs, OpenAI TTS, Play.ht" },
      { name: "Telephony", tech: "Twilio, Custom voice pipelines" },
    ],
  },
  {
    icon: Database,
    title: "Vector Databases & Retrieval",
    items: [
      { name: "Vector Stores", tech: "Pinecone, Weaviate, Qdrant, ChromaDB, FAISS" },
      { name: "Embeddings", tech: "OpenAI, Cohere, Custom fine-tuned models" },
    ],
  },
  {
    icon: Code,
    title: "Development & Integration",
    items: [
      { name: "Backend", tech: "Python, Node.js, FastAPI" },
      { name: "APIs", tech: "RESTful, WebSocket, Webhooks, GraphQL" },
    ],
  },
  {
    icon: Cloud,
    title: "Cloud & Infrastructure",
    items: [
      { name: "Platforms", tech: "AWS, Google Cloud, Azure" },
      { name: "Containerization", tech: "Docker, Kubernetes, Serverless" },
      { name: "Databases", tech: "PostgreSQL, MongoDB, Redis" },
    ],
  },
  {
    icon: Lock,
    title: "Security & Compliance",
    description: "End-to-end encryption, OAuth/JWT authentication, RBAC, GDPR compliance, regular security audits.",
  },
]

export function TechStack() {
  return (
    <section id="tech" className="py-20 sm:py-28 bg-card">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl lg:text-center">
          <p className="text-base font-semibold text-primary">Tech Stack</p>
          <h2 className="mt-2 text-3xl font-bold tracking-tight text-foreground sm:text-4xl text-balance">
            Built on Cutting-Edge Technology
          </h2>
          <p className="mt-6 text-lg leading-8 text-muted-foreground">
            We leverage the most advanced tools and frameworks to deliver robust, scalable, and future-proof solutions.
          </p>
        </div>

        <div className="mx-auto mt-16 max-w-5xl">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {techCategories.map((category) => (
              <div key={category.title} className="rounded-2xl bg-background p-6 border border-border">
                <div className="flex items-center gap-3 mb-4">
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10">
                    <category.icon className="h-5 w-5 text-primary" />
                  </div>
                  <h3 className="font-semibold text-foreground">{category.title}</h3>
                </div>
                {category.description ? (
                  <p className="text-sm text-muted-foreground">{category.description}</p>
                ) : (
                  <div className="space-y-3">
                    {category.items?.map((item) => (
                      <div key={item.name}>
                        <p className="text-sm font-medium text-foreground">{item.name}</p>
                        <p className="text-xs text-muted-foreground">{item.tech}</p>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
