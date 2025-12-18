import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-zinc-50 to-zinc-100 dark:from-zinc-950 dark:to-black">
      {/* Hero Section */}
      <section className="flex min-h-screen flex-col items-center justify-center px-6 py-20 text-center">
        <div className="mx-auto max-w-4xl">
          <div className="mb-8 inline-flex h-32 w-32 items-center justify-center rounded-full bg-gradient-to-br from-blue-500 to-purple-600 text-6xl font-bold text-white shadow-2xl">
            JP
          </div>
          <h1 className="mb-4 bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-5xl font-bold tracking-tight text-transparent dark:from-blue-400 dark:to-purple-400 md:text-7xl">
            John Portfolio
          </h1>
          <p className="mb-4 text-2xl font-semibold text-zinc-700 dark:text-zinc-300 md:text-3xl">
            Full Stack Developer
          </p>
          <p className="mb-12 text-lg text-zinc-600 dark:text-zinc-400 md:text-xl">
            Creating beautiful and functional web experiences
          </p>
          <div className="flex flex-col gap-4 sm:flex-row sm:justify-center">
            <Button asChild size="lg" className="rounded-full bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700">
              <a href="#projects">View Projects</a>
            </Button>
            <Button asChild size="lg" variant="outline" className="rounded-full">
              <a href="#contact">Get in Touch</a>
            </Button>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="bg-white px-6 py-20 dark:bg-zinc-900">
        <div className="mx-auto max-w-4xl">
          <h2 className="mb-4 text-4xl font-bold text-zinc-900 dark:text-zinc-50">
            About Me
          </h2>
          <Separator className="mb-8" />
          <div className="space-y-4 text-lg leading-relaxed text-zinc-700 dark:text-zinc-300">
            <p>
              Hello! I'm a passionate full-stack developer with a love for creating elegant
              solutions to complex problems. With years of experience in web development,
              I specialize in building modern, responsive applications.
            </p>
            <p>
              I believe in writing clean, maintainable code and staying up-to-date with
              the latest technologies. When I'm not coding, you can find me exploring new
              frameworks, contributing to open-source projects, or sharing knowledge with
              the developer community.
            </p>
          </div>
        </div>
      </section>

      {/* Skills Section */}
      <section id="skills" className="px-6 py-20">
        <div className="mx-auto max-w-4xl">
          <h2 className="mb-4 text-4xl font-bold text-zinc-900 dark:text-zinc-50">
            Skills & Technologies
          </h2>
          <Separator className="mb-12" />
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {[
              { category: "Frontend", skills: ["React", "Next.js", "TypeScript", "Tailwind CSS"] },
              { category: "Backend", skills: ["Node.js", "Express", "PostgreSQL", "MongoDB"] },
              { category: "Tools", skills: ["Git", "Docker", "AWS", "Vercel"] },
            ].map((group) => (
              <Card key={group.category} className="transition-transform hover:scale-105">
                <CardHeader>
                  <CardTitle>{group.category}</CardTitle>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-2">
                    {group.skills.map((skill) => (
                      <li
                        key={skill}
                        className="flex items-center text-muted-foreground"
                      >
                        <span className="mr-2 h-2 w-2 rounded-full bg-gradient-to-r from-blue-600 to-purple-600"></span>
                        {skill}
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section id="projects" className="bg-white px-6 py-20 dark:bg-zinc-900">
        <div className="mx-auto max-w-4xl">
          <h2 className="mb-4 text-4xl font-bold text-zinc-900 dark:text-zinc-50">
            Featured Projects
          </h2>
          <Separator className="mb-12" />
          <div className="grid gap-8 md:grid-cols-2">
            {[
              {
                title: "E-Commerce Platform",
                description: "A full-featured online shopping platform with payment integration and admin dashboard.",
                tech: ["Next.js", "Stripe", "PostgreSQL"],
                link: "#",
              },
              {
                title: "Task Management App",
                description: "Collaborative task management tool with real-time updates and team features.",
                tech: ["React", "Firebase", "Tailwind CSS"],
                link: "#",
              },
              {
                title: "Portfolio Website",
                description: "Modern, responsive portfolio website with animations and dark mode support.",
                tech: ["Next.js", "TypeScript", "Tailwind CSS"],
                link: "#",
              },
              {
                title: "Blog Platform",
                description: "Content management system with markdown support and SEO optimization.",
                tech: ["Next.js", "MDX", "Vercel"],
                link: "#",
              },
            ].map((project) => (
              <Card key={project.title} className="group transition-all hover:shadow-2xl">
                <CardHeader>
                  <CardTitle className="text-2xl">{project.title}</CardTitle>
                  <CardDescription>{project.description}</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="mb-4 flex flex-wrap gap-2">
                    {project.tech.map((tech) => (
                      <Badge key={tech} variant="secondary">
                        {tech}
                      </Badge>
                    ))}
                  </div>
                  <Button asChild variant="link" className="h-auto p-0 text-blue-600 dark:text-blue-400">
                    <a href={project.link} className="inline-flex items-center">
                      View Project
                      <svg
                        className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M9 5l7 7-7 7"
                        />
                      </svg>
                    </a>
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="px-6 py-20">
        <div className="mx-auto max-w-4xl text-center">
          <h2 className="mb-4 text-4xl font-bold text-zinc-900 dark:text-zinc-50">
            Get in Touch
          </h2>
          <Separator className="mb-8" />
          <p className="mb-12 text-lg text-zinc-600 dark:text-zinc-400">
            I'm always open to discussing new projects, creative ideas, or opportunities to be part of your visions.
          </p>
          <div className="flex flex-col items-center gap-6 sm:flex-row sm:justify-center">
            <a
              href="mailto:hello@example.com"
              className="flex items-center gap-2 text-lg font-semibold text-zinc-700 transition-colors hover:text-blue-600 dark:text-zinc-300 dark:hover:text-blue-400"
            >
              <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
              </svg>
              hello@example.com
            </a>
            <a
              href="https://github.com"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 text-lg font-semibold text-zinc-700 transition-colors hover:text-blue-600 dark:text-zinc-300 dark:hover:text-blue-400"
            >
              <svg className="h-6 w-6" fill="currentColor" viewBox="0 0 24 24">
                <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/>
              </svg>
              GitHub
            </a>
            <a
              href="https://linkedin.com"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 text-lg font-semibold text-zinc-700 transition-colors hover:text-blue-600 dark:text-zinc-300 dark:hover:text-blue-400"
            >
              <svg className="h-6 w-6" fill="currentColor" viewBox="0 0 24 24">
                <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"/>
              </svg>
              LinkedIn
            </a>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-white px-6 py-8 text-center dark:bg-zinc-900">
        <p className="text-zinc-600 dark:text-zinc-400">
          2025 Personal Portfolio. Built with Next.js and Tailwind CSS.
        </p>
      </footer>
    </div>
  );
}
