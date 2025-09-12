"use client"

import { Button } from "@/components/ui/button"

export function HeroSection() {
  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId)
    element?.scrollIntoView({ behavior: "smooth" })
  }

  return (
    <section className="min-h-screen flex items-center justify-center bg-gradient-to-br from-background via-background to-muted">
      <div className="container mx-auto px-4 py-20">
        <div className="text-center max-w-4xl mx-auto">
          <h1 className="text-4xl md:text-6xl font-bold text-foreground mb-6 text-balance">
            Hi, I'm <span className="text-primary">Kevin Xia</span>
          </h1>
          <h2 className="text-xl md:text-2xl text-muted-foreground mb-6 text-balance">Programmer & Game Developer</h2>
          <p className="text-lg text-muted-foreground mb-8 max-w-lg mx-auto text-pretty">
            I create applications and games that are fun and engaging, bringing ideas to life through code and
            creativity.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" onClick={() => scrollToSection("projects")} className="text-lg px-8">
              View My Work
            </Button>
            <Button variant="outline" size="lg" onClick={() => scrollToSection("contact")} className="text-lg px-8">
              Get In Touch
            </Button>
          </div>
        </div>
      </div>
    </section>
  )
}
