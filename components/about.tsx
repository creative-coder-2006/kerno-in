import { Brain, Code, Heart, Lightbulb, Target } from "lucide-react"

const features = [
  {
    icon: Brain,
    title: "Deep Technical Expertise",
    description: "Our team comprises seasoned developers, AI specialists, and automation architects with extensive experience in building production-ready AI systems.",
  },
  {
    icon: Code,
    title: "Cutting-Edge Technology Stack",
    description: "We specialize in the latest AI frameworks including n8n for workflow orchestration, advanced agentic AI architectures, and state-of-the-art LLM integrations.",
  },
  {
    icon: Target,
    title: "Client-Centric Approach",
    description: "Every business is unique. We take time to understand your specific challenges, workflows, and goals before architecting solutions.",
  },
  {
    icon: Heart,
    title: "Commitment to Excellence",
    description: "Quality isn't negotiable. We rigorously test every automation, optimize for performance, and provide comprehensive documentation and training.",
  },
  {
    icon: Lightbulb,
    title: "Passion for Innovation",
    description: "We're AI enthusiasts constantly exploring emerging technologies, experimenting with new approaches, and pushing the boundaries of what's possible.",
  },
]

export function About() {
  return (
    <section id="about" className="py-20 sm:py-28 bg-card">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl lg:text-center">
          <p className="text-base font-semibold text-primary">About</p>
          <h2 className="mt-2 text-3xl font-bold tracking-tight text-foreground sm:text-4xl text-balance">
            Making AI Accessible for Every Business
          </h2>
          <p className="mt-6 text-lg leading-8 text-muted-foreground">
            At <span className="text-primary font-semibold">kerno.in</span>, we believe every business deserves access to enterprise-grade AI automation, regardless of size or industry.
          </p>
        </div>

        <div className="mx-auto mt-8 max-w-3xl">
          <div className="rounded-2xl bg-background p-8 border border-border">
            <h3 className="text-xl font-semibold text-foreground mb-4">Our Mission</h3>
            <p className="text-muted-foreground">
              To democratize AI technology by building intelligent systems that solve real-world problems, reduce operational overhead, and empower teams to focus on what truly matters—innovation and growth.
            </p>
            <h3 className="text-xl font-semibold text-foreground mb-4 mt-6">Our Vision</h3>
            <p className="text-muted-foreground">
              To become the trusted partner for businesses embarking on their AI transformation journey, making advanced automation accessible, practical, and impactful.
            </p>
          </div>
        </div>

        <div className="mx-auto mt-16 max-w-5xl">
          <h3 className="text-2xl font-bold text-center text-foreground mb-12">What Makes Us Different</h3>
          <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
            {features.map((feature) => (
              <div key={feature.title} className="relative rounded-2xl bg-background p-6 border border-border hover:border-primary/50 transition-colors">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10">
                  <feature.icon className="h-6 w-6 text-primary" aria-hidden="true" />
                </div>
                <h4 className="mt-4 text-lg font-semibold text-foreground">{feature.title}</h4>
                <p className="mt-2 text-sm text-muted-foreground">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
