import { Card, CardContent } from "@/components/ui/card"

export function AboutSection() {
  return (
    <section id="about" className="py-20 bg-muted/30">
      <div className="container mx-auto px-4">
        <h2 className="text-3xl md:text-4xl font-bold text-center text-foreground mb-16 text-balance">About Me</h2>

        <div className="grid lg:grid-cols-2 gap-12 items-start">
          <div className="space-y-6">
            <p className="text-lg text-muted-foreground leading-relaxed text-pretty">
              I'm a passionate programmer and game developer with a love for creating digital experiences that captivate
              and engage users. My journey in technology started with curiosity about how games work, which led me to
              explore the fascinating world of software development.
            </p>
            <p className="text-lg text-muted-foreground leading-relaxed text-pretty">
              When I'm not coding, I enjoy exploring new technologies, contributing to open-source projects, and
              constantly learning about the latest trends in game development and software engineering. I believe in
              writing clean, efficient code that not only works but is also maintainable and scalable.
            </p>
          </div>

          <Card className="bg-card border-border">
            <CardContent className="p-8">
              <h3 className="text-xl font-semibold text-foreground mb-6">What I Enjoy</h3>
              <div className="space-y-4">
                <div className="flex items-center gap-3">
                  <span className="text-2xl">🎮</span>
                  <span className="text-lg text-muted-foreground">Gaming</span>
                </div>
                <div className="flex items-center gap-3">
                  <span className="text-2xl">🍳</span>
                  <span className="text-lg text-muted-foreground">Cooking</span>
                </div>
                <div className="flex items-center gap-3">
                  <span className="text-2xl">💻</span>
                  <span className="text-lg text-muted-foreground">Coding</span>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  )
}
