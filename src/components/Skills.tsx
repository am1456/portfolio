"use client"

import dynamic from "next/dynamic"
import { skills } from "@/lib/data"
import {
  siC, siCplusplus, siPython, siJavascript, siTypescript,
  siReact, siNextdotjs, siHtml5, siCss, siTailwindcss,
  siNodedotjs, siExpress, siZod, siMongodb,
  siGit, siGithub, siPostman, siVite, siAppwrite,
} from "simple-icons"
import type { SimpleIcon } from "simple-icons"

// ssr:false — Three.js needs browser APIs
const SkillsModel = dynamic(() => import("@/components/SkillsModel"), { ssr: false })

const iconMap: Record<string, SimpleIcon> = {
  c:            siC,
  cplusplus:    siCplusplus,
  python:       siPython,
  javascript:   siJavascript,
  typescript:   siTypescript,
  react:        siReact,
  nextdotjs:    siNextdotjs,
  html5:        siHtml5,
  css3:         siCss,
  tailwindcss:  siTailwindcss,
  nodedotjs:    siNodedotjs,
  express:      siExpress,
  zod:          siZod,
  mongodb:      siMongodb,
  git:          siGit,
  github:       siGithub,
  postman:      siPostman,
  vite:         siVite,
  appwrite:     siAppwrite,
}

function SkillCard({ name, icon, color, docs }: {
  name: string
  icon: string
  color: string
  docs: string
}) {
  const si = iconMap[icon]

  return (
    <a
      href={docs}
      target="_blank"
      rel="noopener noreferrer"
      title={`${name} docs`}
      className="glass-card rounded-xl p-4 flex flex-col items-center gap-3 w-24
                 hover:scale-105 hover:border-emerald-400/50 transition-all duration-300"
    >
      {si ? (
        <svg role="img" viewBox="0 0 24 24" width={28} height={28} style={{ fill: color }}>
          <path d={si.path} />
        </svg>
      ) : (
        <span className="text-emerald-400 text-xs font-bold">{name[0]}</span>
      )}
      <span className="text-xs text-zinc-400 text-center leading-tight">{name}</span>
    </a>
  )
}

function SkillGroup({ title, items }: {
  title: string
  items: typeof skills.languages
}) {
  return (
    <div>
      <h3 className="text-xs font-semibold text-emerald-400 uppercase tracking-widest mb-4">
        {title}
      </h3>
      <div className="flex flex-wrap gap-3">
        {items.map((skill) => (
          <SkillCard key={skill.name} {...skill} />
        ))}
      </div>
    </div>
  )
}

function Skills() {
  return (
    <section id="skills" className="section">
      <p className="section-subtitle">What I work with</p>
      <h2 className="section-title mb-10">Skills</h2>

      {/* Two-column: 3D model left, skill cards right */}
      <div className="grid grid-cols-1 md:grid-cols-[1fr_1.6fr] gap-10 items-center">

        {/* ── Left: 3D torus knot, desktop only ── */}
        <div className="hidden md:flex items-center justify-center h-[460px]">
          <SkillsModel />
        </div>

        {/* ── Right: skill categories ── */}
        <div className="space-y-10">
          <SkillGroup title="Languages"  items={skills.languages} />
          <SkillGroup title="Frontend"   items={skills.frontend}  />
          <SkillGroup title="Backend"    items={skills.backend}   />
          <SkillGroup title="Tools"      items={skills.tools}     />
        </div>

      </div>
    </section>
  )
}

export default Skills
