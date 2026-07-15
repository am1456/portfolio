"use client"

import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { z } from "zod"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Label } from "@/components/ui/label"
import { personalInfo } from "@/lib/data"
import { siGithub, siX, siInstagram, siReddit } from "simple-icons"
import Image from "next/image"

const schema = z.object({
  name:    z.string().min(2, "Name must be at least 2 characters"),
  email:   z.string().email("Enter a valid email"),
  message: z.string().min(10, "Message must be at least 10 characters"),
})

type FormData = z.infer<typeof schema>

const socials = [
  {
    label:    "GitHub",
    href:     personalInfo.github,
    icon:     "github",   // simple-icons
  },
  {
    label:    "LinkedIn",
    href:     personalInfo.linkedin,
    icon:     "linkedin", // custom image
  },
  {
    label:    "X (Twitter)",
    href:     personalInfo.x,
    icon:     "x",        // simple-icons
  },
  {
    label:    "Instagram",
    href:     personalInfo.instagram,
    icon:     "instagram", // simple-icons
  },
  {
    label:    "Reddit",
    href:     personalInfo.reddit,
    icon:     "reddit",    // simple-icons
  },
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
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
    reset,
  } = useForm<FormData>({ resolver: zodResolver(schema) })

  const onSubmit = async (data: FormData) => {
    const subject = encodeURIComponent(`Portfolio Contact from ${data.name}`)
    const body = encodeURIComponent(
      `Name: ${data.name}\nEmail: ${data.email}\n\nMessage:\n${data.message}`
    )
    window.location.href = `mailto:${personalInfo.email}?subject=${subject}&body=${body}`
    reset()
  }

  return (
    <section id="contact" className="section">
      <p className="section-subtitle">Get in touch</p>
      <h2 className="section-title mb-4">Contact Me</h2>
      <p className="text-zinc-400 text-sm mb-10">
        Have a project in mind or just want to say hi? Drop me a message.
      </p>

      {/* Two column layout */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-start">

        {/* Left — Form */}
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">

          <div className="space-y-1.5">
            <Label htmlFor="name">Name</Label>
            <Input id="name" placeholder="Your name" {...register("name")} />
            {errors.name && <p className="text-xs text-red-400">{errors.name.message}</p>}
          </div>

          <div className="space-y-1.5">
            <Label htmlFor="email">Email</Label>
            <Input id="email" type="email" placeholder="your@email.com" {...register("email")} />
            {errors.email && <p className="text-xs text-red-400">{errors.email.message}</p>}
          </div>

          <div className="space-y-1.5">
            <Label htmlFor="message">Message</Label>
            <Textarea id="message" placeholder="What's on your mind..." rows={5} {...register("message")} />
            {errors.message && <p className="text-xs text-red-400">{errors.message.message}</p>}
          </div>

          <Button
            type="submit"
            disabled={isSubmitting}
            className="w-full transition-all duration-300 hover:shadow-[0_0_20px_rgba(52,211,153,0.4)] hover:scale-[1.01]"
          >
            {isSubmitting ? "Opening mail..." : "Send Message"}
          </Button>

          <p className="text-xs text-zinc-500">
            Or reach me at{" "}
            <a href={`mailto:${personalInfo.email}`} className="text-emerald-400 hover:underline">
              {personalInfo.email}
            </a>
          </p>

        </form>

        {/* Right — Social handles inside glass card */}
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
