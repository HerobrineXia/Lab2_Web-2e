import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"

export function ProjectsSection() {
  const projects = [
    {
      title: "Tower Defense Game",
      description:
        "An engaging tower defense game built with Unity and C#, featuring multiple levels, enemy types, and strategic gameplay mechanics.",
      image: "/tower-defense-game-screenshot.jpg",
      technologies: ["Unity", "C#", "Game Design"],
    },
    {
      title: "Web Portfolio",
      description:
        "A responsive personal portfolio website showcasing projects and skills, built with modern web technologies.",
      image: "/modern-web-portfolio-design.jpg",
      technologies: ["React", "Next.js", "Tailwind CSS"],
    },
    {
      title: "Task Management App",
      description:
        "A full-stack task management application with user authentication, real-time updates, and collaborative features.",
      image: "/task-management-app.png",
      technologies: ["Python", "SQL", "Web Development"],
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
                    <span key={techIndex} className="px-3 py-1 bg-primary/10 text-primary text-sm rounded-full">
                      {tech}
                    </span>
                  ))}
                </div>
                <Button className="w-full bg-transparent" variant="outline">
                  View Project
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
