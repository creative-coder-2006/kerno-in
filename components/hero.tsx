import Link from "next/link"
import { Button } from "@/components/ui/button"
import { ArrowRight, Sparkles } from "lucide-react"

export function Hero() {
  return (
    <section className="relative overflow-hidden py-20 sm:py-32">
      <div className="absolute inset-0 -z-10 overflow-hidden">
        <div className="absolute left-1/2 top-0 -translate-x-1/2 w-[800px] h-[800px] rounded-full bg-primary/5 blur-3xl" />
      </div>
      
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <div className="mb-8 flex justify-center">
            <div className="inline-flex items-center gap-2 rounded-full bg-primary/10 px-4 py-2 text-sm font-medium text-primary">
              <Sparkles className="h-4 w-4" />
              AI Automation Experts
            </div>
          </div>
          
          <h1 className="text-4xl font-bold tracking-tight text-foreground sm:text-6xl text-balance">
            Transform Your Business Operations with{" "}
            <span className="text-primary">Intelligent AI Automation</span>
          </h1>
          
          <p className="mt-6 text-lg leading-8 text-muted-foreground text-pretty">
            <span className="text-primary font-semibold">kerno.in</span> builds cutting-edge AI solutions that eliminate repetitive tasks, enhance customer experiences, and unlock unprecedented efficiency for forward-thinking businesses.
          </p>
          
          <p className="mt-4 text-base text-muted-foreground">
            Stop wasting time on manual processes. Our expert team designs and deploys custom AI automation systems that work 24/7, scale effortlessly, and deliver measurable ROI from day one.
          </p>
          
          <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
            <Button size="lg" asChild className="w-full sm:w-auto">
              <Link href="#contact">
                Schedule Your Free Consultation
                <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
            <Button variant="outline" size="lg" asChild className="w-full sm:w-auto bg-transparent">
              <Link href="#services">
                Explore Our Services
              </Link>
            </Button>
          </div>
        </div>
      </div>
    </section>
  )
}
