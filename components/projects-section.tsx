import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"

export function ProjectsSection() {
  const projects = [
    {
      title: "Draw and Guess – Real Time",
      description:
        "A Java-based multiplayer word guessing game for 2-8 players where one player draws a secret word while others guess in real time. Features Java Swing GUI, networking synchronization, and was developed for university coursework (CSCI-4963).",
      image: "/draw-and-guess-game-screenshot.jpg",
      technologies: ["Java", "Java Swing", "Networking", "GUI Design"],
    },
    {
      title: "Tower Defense Game",
      description:
        "An engaging tower defense game built with Unity and C#, featuring multiple levels, enemy types, and strategic gameplay mechanics.",
      image: "/tower-defense-game-screenshot.jpg",
      technologies: ["Unity", "C#", "Game Design"],
    },
    {
      title: "Lime Companion",
      description:
        "A frontend web application built with Next.js, TypeScript, and Tailwind CSS for managing loadouts in Destiny 2. Features Bungie API integration, OAuth authentication, inventory management, and state management with context providers. Open source under MIT license.",
      image: "/lime-companion-destiny2-app.jpg",
      technologies: ["Next.js", "TypeScript", "Tailwind CSS", "Bungie API", "OAuth"],
    },
  ]

  return (
    <section id="projects" className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <h2 className="text-3xl md:text-4xl font-bold text-center text-foreground mb-16 text-balance">My Projects</h2>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <Card key={index} className="group hover:shadow-lg transition-all duration-300 border-border bg-card">
              <div className="overflow-hidden rounded-t-lg">
                <img
                  src={project.image || "/placeholder.svg"}
                  alt={project.title}
                  className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
                />
              </div>
              <CardHeader>
                <CardTitle className="text-xl text-card-foreground">{project.title}</CardTitle>
                <CardDescription className="text-muted-foreground text-pretty">{project.description}</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="flex flex-wrap gap-2 mb-4">
                  {project.technologies.map((tech, techIndex) => (
                    <span
                      key={techIndex}
                      className="px-3 py-1 bg-primary/10 text-primary-foreground bg-primary text-sm rounded-full"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
