"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { personalInfo } from "@/lib/data"
import Image from "next/image"
import { Menu, X } from "lucide-react"

const navLinks = [
  { label: "About",    href: "#about"    },
  { label: "Skills",   href: "#skills"   },
  { label: "Projects", href: "#projects" },
  { label: "Contact",  href: "#contact"  },
]

export default function Navbar() {
  const [active, setActive]     = useState<string>("")
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      const sections = Array.from(
        document.querySelectorAll("section[id]")
      ) as HTMLElement[]

      if (window.innerHeight + window.scrollY >= document.body.offsetHeight - 80) {
        setActive(sections[sections.length - 1].id)
        return
      }

      const trigger = window.scrollY + window.innerHeight * 0.35
      for (let i = sections.length - 1; i >= 0; i--) {
        if (sections[i].offsetTop <= trigger) {
          setActive(sections[i].id)
          break
        }
      }
    }

    window.addEventListener("scroll", handleScroll, { passive: true })
    handleScroll()
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  const handleDownload = () => {
    const link = document.createElement("a")
    link.href = personalInfo.cvPath
    link.download = "Arpan_Mandal_Resume.pdf"
    link.click()
  }

  const linkClass = (id: string) =>
    `relative text-sm transition-colors duration-200
     after:absolute after:bottom-[-4px] after:left-0
     after:h-[2px] after:bg-emerald-400
     after:transition-all after:duration-300
     ${active === id
       ? "text-emerald-400 after:w-full"
       : "text-zinc-400 hover:text-emerald-400 after:w-0 hover:after:w-full"
     }`

  return (
    <nav className="navbar-blur sticky top-0 z-50">
      <div className="max-w-6xl mx-auto px-6 flex items-center justify-between h-16">

        {/* Logo */}
        <a href="#hero" onClick={() => setMenuOpen(false)} className="flex items-center gap-3">
          {/* Spinning border wrapper */}
          <div className="relative w-10 h-10 shrink-0">
            {/* Rotating conic-gradient layer */}
            <div className="logo-spin-border absolute inset-0 rounded-full" />
            {/* Image sits on top with a 2px gap (acts as the border gap) */}
            <div className="absolute inset-[2px] rounded-full overflow-hidden bg-[#0d1117]">
              <Image
                src="/logo.jpeg"
                alt="Arpan Mandal"
                width={36}
                height={36}
                className="object-cover w-full h-full"
              />
            </div>
          </div>
          <span className="text-sm font-semibold text-emerald-400">Arpan Mandal</span>
        </a>

        {/* Desktop nav — hidden on mobile */}
        <div className="hidden md:flex items-center gap-8">
          {navLinks.map(({ label, href }) => (
            <a key={href} href={href} className={linkClass(href.replace("#", ""))}>
              {label}
            </a>
          ))}
          <Button
            onClick={handleDownload}
            className="transition-all duration-300 hover:shadow-[0_0_16px_rgba(52,211,153,0.5)] hover:scale-[1.03]"
          >
            Download Resume
          </Button>
        </div>

        {/* Hamburger — shown only on mobile */}
        <button
          className="md:hidden p-2 text-zinc-400 hover:text-emerald-400 transition-colors"
          onClick={() => setMenuOpen((o) => !o)}
          aria-label="Toggle menu"
        >
          {menuOpen ? <X size={22} /> : <Menu size={22} />}
        </button>

      </div>

      {/* Mobile dropdown menu */}
      {menuOpen && (
        <div className="md:hidden border-t border-emerald-900/30 px-6 py-5 flex flex-col gap-4 navbar-blur">
          {navLinks.map(({ label, href }) => (
            <a
              key={href}
              href={href}
              onClick={() => setMenuOpen(false)}
              className={`text-sm font-medium transition-colors ${
                active === href.replace("#", "")
                  ? "text-emerald-400"
                  : "text-zinc-400 hover:text-emerald-400"
              }`}
            >
              {label}
            </a>
          ))}
          <Button
            onClick={() => { handleDownload(); setMenuOpen(false) }}
            className="w-full mt-1"
          >
            Download Resume
          </Button>
        </div>
      )}
    </nav>
  )
}