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
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="text-center lg:text-left">
            <h1 className="text-4xl md:text-6xl font-bold text-foreground mb-6 text-balance">
              Hi, I'm <span className="text-primary">Kevin Xia</span>
            </h1>
            <h2 className="text-xl md:text-2xl text-muted-foreground mb-6 text-balance">Programmer & Game Developer</h2>
            <p className="text-lg text-muted-foreground mb-8 max-w-lg text-pretty">
              I create applications and games that are fun and engaging, bringing ideas to life through code and
              creativity.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
              <Button size="lg" onClick={() => scrollToSection("projects")} className="text-lg px-8">
                View My Work
              </Button>
              <Button variant="outline" size="lg" onClick={() => scrollToSection("contact")} className="text-lg px-8">
                Get In Touch
              </Button>
            </div>
          </div>

          <div className="flex justify-center lg:justify-end">
            <div className="w-80 h-80 bg-gradient-to-br from-primary/20 to-accent/20 rounded-full flex items-center justify-center">
              <img
                src="/professional-headshot-of-a-programmer.jpg"
                alt="Kevin Xia - Professional Photo"
                className="w-72 h-72 rounded-full object-cover border-4 border-background shadow-xl"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
