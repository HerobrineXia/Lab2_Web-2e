export function Footer() {
  return (
    <footer className="bg-foreground text-background py-8">
      <div className="container mx-auto px-4">
        <div className="flex flex-col md:flex-row justify-between items-center">
          <div className="text-center md:text-left mb-4 md:mb-0">
            <p className="text-sm">© 2024 Kevin Xia. All rights reserved.</p>
          </div>

          <div className="flex gap-4">
            <a href="#" className="text-background/80 hover:text-background transition-colors">
              GitHub
            </a>
            <a href="#" className="text-background/80 hover:text-background transition-colors">
              LinkedIn
            </a>
            <a href="#" className="text-background/80 hover:text-background transition-colors">
              Twitter
            </a>
          </div>
        </div>
      </div>
    </footer>
  )
}
