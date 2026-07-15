"use client"

import { useState, useEffect } from "react"
import dynamic from "next/dynamic"
import { personalInfo } from "@/lib/data"
import { Button } from "./ui/button"
import { siGithub, siLeetcode } from "simple-icons"
import Image from "next/image"

// ssr:false — Three.js needs browser APIs, can't run on server
const HeroModel = dynamic(() => import("@/components/HeroModel"), { ssr: false })

const phrases = [
  '< hello world />',
  'printf("Hello, World!");',
  'cout << "Hello, World!";',
  'print("Hello, World!")',
  'console.log("Hello, World!")',
]

function Hero() {
  const [displayed, setDisplayed] = useState('')
  const [phraseIndex, setPhraseIndex] = useState(0)
  const [isDeleting, setIsDeleting] = useState(false)

  useEffect(() => {
    const current = phrases[phraseIndex]
    let timeout: ReturnType<typeof setTimeout>

    if (!isDeleting && displayed.length < current.length) {
      // Still typing — 80ms per character
      timeout = setTimeout(() => {
        setDisplayed(current.slice(0, displayed.length + 1))
      }, 80)
    } else if (!isDeleting && displayed.length === current.length) {
      // Fully typed — pause 1.5s then start deleting
      timeout = setTimeout(() => setIsDeleting(true), 1500)
    } else if (isDeleting && displayed.length > 0) {
      // Deleting — 40ms per character (faster)
      timeout = setTimeout(() => {
        setDisplayed(current.slice(0, displayed.length - 1))
      }, 40)
    } else if (isDeleting && displayed.length === 0) {
      // Done deleting — move to next phrase
      setIsDeleting(false)
      setPhraseIndex((i) => (i + 1) % phrases.length)
    }

    return () => clearTimeout(timeout)
  }, [displayed, isDeleting, phraseIndex])

  const handleDownload = () => {
    const link = document.createElement("a")
    link.href = personalInfo.cvPath
    link.download = "Arpan_Mandal_Resume.pdf"
    link.click()
  }

  return (
    <section
      id="hero"
      className="flex items-center min-h-[80vh] md:min-h-screen"
    >
      <div className="section fade-up w-full">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">

        {/* ── Left column: all text content ── */}
        <div>

        <p className="text-white font-mono text-sm mb-4 h-5">
          {displayed}
          <span className="animate-pulse">|</span>
        </p>


        <h1 className="text-5xl md:text-7xl font-bold text-glow mb-3">
          Arpan Mandal
        </h1>
        <p className="text-xl text-zinc-400 mb-2">{personalInfo.role}</p>
        <p className="text-sm text-zinc-500 mb-10">{personalInfo.college}</p>
        <div className="flex items-center gap-4 mb-6">
          <a
            href={personalInfo.github}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub"
            className="p-2 rounded-full border border-zinc-700 hover:border-emerald-400 transition-all group"
          >
            <svg role="img" viewBox="0 0 24 24" width={20} height={20}
              className="fill-zinc-400 group-hover:fill-emerald-400 transition-colors">
              <path d={siGithub.path} />
            </svg>
          </a>

          <a
            href={personalInfo.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn"
            className="p-2 rounded-full border border-zinc-700 hover:border-emerald-400 transition-all group"
          >
            <Image
              src="/LinkedIn_icon.svg.png"
              alt="LinkedIn"
              width={20}
              height={20}
              className="opacity-60 group-hover:opacity-100 transition-opacity"
            />
          </a>

          <a
            href={personalInfo.leetcode}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LeetCode"
            className="p-2 rounded-full border border-zinc-700 hover:border-emerald-400 transition-all group"
          >
            <svg role="img" viewBox="0 0 24 24" width={20} height={20}
              className="fill-zinc-400 group-hover:fill-emerald-400 transition-colors">
              <path d={siLeetcode.path} />
            </svg>
          </a>
        </div>


        <div className="flex flex-wrap items-center gap-4">
          <Button
            onClick={handleDownload}
            className="transition-all duration-300 hover:shadow-[0_0_20px_rgba(52,211,153,0.5)] hover:scale-[1.03]"
          >
            Download Resume
          </Button>
          <Button
            variant="outline"
            asChild
            className="transition-all duration-300 hover:border-emerald-400 hover:text-emerald-400 hover:shadow-[0_0_15px_rgba(52,211,153,0.25)] hover:scale-[1.03]"
          >
            <a href="#projects">View Projects</a>
          </Button>
        </div>{/* end buttons div */}

        </div>{/* ── end left column ── */}

        {/* ── Right column: 3D model, desktop only ── */}
        <div className="hidden md:flex items-center justify-center h-120">
          <HeroModel />
        </div>

        </div>{/* end grid */}
      </div>
    </section>
  )
}

export default Hero