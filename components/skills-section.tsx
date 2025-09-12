export function SkillsSection() {
  const skillCategories = [
    {
      category: "Programming Languages",
      skills: ["Python", "Java", "C#", "C++"],
    },
    {
      category: "Game Development",
      skills: ["Unity", "Game Design"],
    },
    {
      category: "Web Technologies",
      skills: ["React", "Next.js", "HTML/CSS"],
    },
    {
      category: "Database & Tools",
      skills: ["SQL", "Git", "VS Code"],
    },
  ]

  return (
    <section id="skills" className="py-20 bg-muted/30">
      <div className="container mx-auto px-4">
        <h2 className="text-3xl md:text-4xl font-bold text-center text-foreground mb-16 text-balance">
          Skills & Technologies
        </h2>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {skillCategories.map((category, index) => (
            <div key={index} className="text-center">
              <h3 className="text-xl font-semibold text-foreground mb-6 text-balance">{category.category}</h3>
              <div className="flex flex-wrap gap-3 justify-center">
                {category.skills.map((skill, skillIndex) => (
                  <span
                    key={skillIndex}
                    className="px-4 py-2 bg-primary text-primary-foreground rounded-full text-sm font-medium hover:bg-primary/90 transition-colors"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
