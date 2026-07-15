"use client"

import { projects } from "@/lib/data"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { ExternalLink } from "lucide-react"
import { siGithub } from "simple-icons"
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel"

function Projects() {
  return (
    <section id="projects" className="w-full py-20" style={{ backgroundColor: "#161b22" }}>
      <div className="max-w-6xl mx-auto px-6">

        <p className="section-subtitle">What I&apos;ve built</p>
        <h2 className="section-title mb-10">Projects</h2>

        <Carousel
          opts={{ align: "start", loop: true }}
          className="w-full px-8 md:px-10"
        >
          <CarouselContent className="-ml-4">
            {projects.map((project) => (
              <CarouselItem key={project.title} className="pl-4 basis-full md:basis-1/2">
                <Card className="glass-card border-0 rounded-xl h-full">
                  <CardContent className="p-6 flex flex-col h-full gap-4">

                    <div className="flex items-start justify-between gap-2">
                      <h3 className="text-base font-semibold text-foreground leading-snug">
                        {project.title}
                      </h3>
                      <Badge
                        variant="outline"
                        className={project.status === "Completed"
                          ? "text-emerald-400 border-emerald-400/30 shrink-0 text-xs"
                          : "text-amber-400 border-amber-400/30 shrink-0 text-xs"
                        }
                      >
                        {project.status}
                      </Badge>
                    </div>

                    <p className="text-xs text-zinc-500">{project.date}</p>

                    <p className="text-sm text-zinc-400 leading-relaxed flex-1">
                      {project.description}
                    </p>

                    <div className="flex flex-wrap gap-2">
                      {project.tags.map((tag) => (
                        <Badge key={tag} variant="secondary" className="text-xs">
                          {tag}
                        </Badge>
                      ))}
                    </div>

                    <div className="flex items-center gap-4 pt-2">
                      <a href={project.github} target="_blank" rel="noopener noreferrer"
                         className="flex items-center gap-1.5 text-xs text-zinc-400 hover:text-emerald-400 transition-colors">
                        <svg viewBox="0 0 24 24" width={14} height={14} className="fill-current">
                          <path d={siGithub.path} />
                        </svg>
                        GitHub
                      </a>
                      {project.live && (
                        <a href={project.live} target="_blank" rel="noopener noreferrer"
                           className="flex items-center gap-1.5 text-xs text-zinc-400 hover:text-emerald-400 transition-colors">
                          <ExternalLink size={14} />
                          Live Site
                        </a>
                      )}
                    </div>

                  </CardContent>
                </Card>
              </CarouselItem>
            ))}
          </CarouselContent>

          {/* Prev / Next buttons */}
          <CarouselPrevious className="border-emerald-400/30 hover:border-emerald-400 hover:text-emerald-400 -left-4" />
          <CarouselNext className="border-emerald-400/30 hover:border-emerald-400 hover:text-emerald-400 -right-4" />
        </Carousel>

      </div>
    </section>
  )
}

export default Projects
