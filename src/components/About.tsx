import { GraduationCap, Code2, Brain, MapPin, Users } from "lucide-react";

const quickInfo = [
  { icon: GraduationCap, label: "NIT Jamshedpur — CSE, Batch of '28" },
  { icon: Code2,         label: "Full Stack Web Developer" },
  { icon: Brain,         label: "Practicing DSA on LeetCode" },
  { icon: MapPin,        label: "Jamshedpur, Jharkhand, India" },
  { icon: Users,         label: "Open to internships & collaborations" },
];

function About() {
  return (
    <section id="about" className="w-full py-20" style={{ backgroundColor: "#161b22" }}>
      <div className="max-w-6xl mx-auto px-6">

        <p className="section-subtitle">About Me</p>
        <h2 className="section-title mb-10">A little about myself</h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 md:gap-16 items-start">

          <div className="space-y-5 text-zinc-400 leading-relaxed text-base">
            <p>
              Hey! I&apos;m Arpan, a CSE undergrad at NIT Jamshedpur (batch of &apos;28).
              I got into web dev because I liked building things people can actually
              use — not just toy projects that sit on GitHub forever.
            </p>
            <p>
              I work mostly with the MERN stack and Next.js. Alongside that,
              I&apos;ve been practicing DSA on LeetCode — it&apos;s a different kind of
              thinking from web dev and I actually enjoy it.
            </p>
            <p>
              Right now I&apos;m focused on getting better at both — building real
              projects and sharpening problem solving. If you want to collaborate
              or just talk tech, feel free to reach out.
            </p>
          </div>

          <div className="glass-card rounded-xl p-6 space-y-4">
            <h3 className="text-xs font-semibold text-emerald-400 uppercase tracking-widest mb-5">
              Quick Info
            </h3>

            {quickInfo.map(({ icon: Icon, label }) => (
              <div key={label} className="flex items-center gap-3 text-sm text-zinc-400">
                <Icon size={16} className="text-emerald-400 shrink-0" />
                <span>{label}</span>
              </div>
            ))}
          </div>

        </div>
      </div>
    </section>
  );
}

export default About;
