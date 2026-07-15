
export const personalInfo = {
  name: "Arpan Mandal",
  role: "Full Stack Developer & DSA Practitioner",
  college: "NIT Jamshedpur — CSE, Batch of '28",
  email: "arpanmandal1452006@gmail.com",
  github: "https://github.com/am1456",
  linkedin: "https://www.linkedin.com/in/arpan-mandal-5b6769328/",
  leetcode: "https://leetcode.com/u/AM1470/",
  instagram: "https://www.instagram.com/arpanmandal_147/",
  x: "https://x.com/ArpanMandal147",
  reddit: "https://www.reddit.com/u/AM-IND_1456712/s/0X1h0oQ6yn",
  cvPath: "/resume.pdf",
};

export const skills = {
  languages: [
    { name: "C", icon: "c", color: "#A8B9CC", docs: "https://devdocs.io/c/" },
    { name: "C++", icon: "cplusplus", color: "#00599C", docs: "https://cplusplus.com/doc/" },
    { name: "Python", icon: "python", color: "#3776AB", docs: "https://docs.python.org/" },
    { name: "JavaScript", icon: "javascript", color: "#F7DF1E", docs: "https://developer.mozilla.org/en-US/docs/Web/JavaScript" },
    { name: "TypeScript", icon: "typescript", color: "#3178C6", docs: "https://www.typescriptlang.org/docs/" },
  ],
  frontend: [
    { name: "React", icon: "react", color: "#61DAFB", docs: "https://react.dev" },
    { name: "Next.js", icon: "nextdotjs", color: "#ffffff", docs: "https://nextjs.org/docs" },
    { name: "HTML", icon: "html5", color: "#E34F26", docs: "https://developer.mozilla.org/en-US/docs/Web/HTML" },
    { name: "CSS", icon: "css3", color: "#1572B6", docs: "https://developer.mozilla.org/en-US/docs/Web/CSS" },
    { name: "Tailwind", icon: "tailwindcss", color: "#06B6D4", docs: "https://tailwindcss.com/docs" },
  ],
  backend: [
    { name: "Node.js", icon: "nodedotjs", color: "#339933", docs: "https://nodejs.org/docs" },
    { name: "Express", icon: "express", color: "#ffffff", docs: "https://expressjs.com" },
    { name: "Zod", icon: "zod", color: "#3E67B1", docs: "https://zod.dev" },
    { name: "MongoDB", icon: "mongodb", color: "#47A248", docs: "https://www.mongodb.com/docs/" },
  ],
  tools: [
    { name: "Git", icon: "git", color: "#F05032", docs: "https://git-scm.com/doc" },
    { name: "GitHub", icon: "github", color: "#ffffff", docs: "https://docs.github.com" },
    { name: "Postman", icon: "postman", color: "#FF6C37", docs: "https://learning.postman.com/docs" },
    { name: "Vite", icon: "vite", color: "#646CFF", docs: "https://vitejs.dev/guide/" },
    { name: "Appwrite", icon: "appwrite", color: "#FD366E", docs: "https://appwrite.io/docs" },
  ],
}

export const projects = [
  {
    title: "Hostel Management Platform (HMP)",
    description:
      "A role-based hostel management system built on the MERN stack. Uses a closed-system architecture — no public sign-up, all users are created by Admin. Supports Admin, Warden, and Student roles with strict access control. Students can raise and track hostel complaints through a structured workflow; Wardens manage complaints for their assigned hostel.",
    tags: ["MongoDB", "Express", "React", "Node.js"],
    github: "https://github.com/am1456/H.M.P.",
    live: "https://hmp-frontend.onrender.com/",
    date: "Dec 2025 – Present",
    status: "In Development",
  },
  {
    title: "Anonymous Messaging Platform",
    description:
      "Full-stack anonymous messaging app using Next.js App Router and TypeScript. Secure auth via NextAuth.js (Credentials + Google OAuth). Public shareable profile links let anyone send anonymous messages without logging in. Integrated Groq AI for message suggestions. Zod schema validation, safe MongoDB ObjectId handling, and zero sender-identifying data stored.",
    tags: ["Next.js", "TypeScript", "MongoDB", "Zod", "NextAuth"],
    github: "https://github.com/am1456/Anonymous-Message",
    live: "https://anonymous-message-seven.vercel.app/",
    date: "Jan 2026",
    status: "Completed",
  },
  {
    title: "E-Malkhana",
    description:
      "A digital evidence management system for police stations built on Next.js. Covers the full workflow — login, case creation, property entry with multi-step forms, dynamic QR code generation per property, chain of custody tracking (movement logs), and property disposal management. Includes a dashboard showing total, disposed, and pending cases with search and print capabilities.",
    tags: ["Next.js", "TypeScript", "MongoDB"],
    github: "https://github.com/am1456/e-malkhana",
    live: "https://e-malkhana-nk4hl47me-arpan-mandal-s-projects.vercel.app/login",
    date: "Feb 2026",
    status: "Completed",
  },
]


