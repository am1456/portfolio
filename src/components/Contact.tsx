
import { personalInfo } from "@/lib/data"
import { siGithub, siX, siInstagram, siReddit } from "simple-icons"
import Image from "next/image"
import { Mail } from "lucide-react"

const socials = [
  { label: "GitHub",      href: personalInfo.github,    icon: "github" },
  { label: "LinkedIn",    href: personalInfo.linkedin,  icon: "linkedin" },
  { label: "X (Twitter)", href: personalInfo.x,         icon: "x" },
  { label: "Instagram",   href: personalInfo.instagram, icon: "instagram" },
  { label: "Reddit",      href: personalInfo.reddit,    icon: "reddit" },
]

const siMap: Record<string, string> = {
  github:    siGithub.path,
  x:         siX.path,
  instagram: siInstagram.path,
  reddit:    siReddit.path,
}

function SocialLink({ label, href, icon }: { label: string; href: string; icon: string }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="flex items-center gap-4 text-sm text-zinc-400 hover:text-emerald-400 transition-colors duration-200 group"
    >
      <span className="p-3 rounded-full border border-zinc-700 group-hover:border-emerald-400 transition-all duration-200">
        {icon === "linkedin" ? (
          <Image src="/LinkedIn_icon.svg.png" alt="LinkedIn" width={20} height={20}
            className="opacity-60 group-hover:opacity-100 transition-opacity" />
        ) : (
          <svg role="img" viewBox="0 0 24 24" width={20} height={20} className="fill-current">
            <path d={siMap[icon]} />
          </svg>
        )}
      </span>
      <span className="text-sm font-medium">{label}</span>
    </a>
  )
}

function Contact() {
  return (
    <section id="contact" className="section">
      <p className="section-subtitle">Get in touch</p>
      <h2 className="section-title mb-4">Contact Me</h2>
      <p className="text-zinc-400 text-sm mb-10">
        Have a project in mind or just want to say hi? Reach out via email or find me on any of the platforms below.
      </p>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-start">

        {/* Left — Direct email */}
        <div className="glass-card rounded-xl p-8 flex flex-col gap-4">
          <h3 className="text-base font-semibold text-foreground">Email</h3>
          <a
            href={`mailto:${personalInfo.email}`}
            className="flex items-center gap-2 text-sm text-zinc-400 hover:text-emerald-400 transition-colors w-fit"
          >
            <Mail size={16} />
            {personalInfo.email}
          </a>
        </div>

        {/* Right — Social handles */}
        <div className="glass-card rounded-xl p-8 space-y-6 h-fit">
          <div>
            <h3 className="text-base font-semibold text-foreground mb-1">Connect with me</h3>
            <p className="text-xs text-zinc-500 mb-6">Find me across the internet</p>
            <div className="space-y-4">
              {socials.map((s) => (
                <SocialLink key={s.label} {...s} />
              ))}
            </div>
          </div>
        </div>

      </div>
    </section>
  )
}

export default Contact
