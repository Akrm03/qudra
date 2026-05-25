import { UserCircle2, BookOpenText, Sparkles } from "lucide-react";
import { FadeUp } from "./FadeUp";

const steps = [
  {
    icon: UserCircle2,
    title: "Create your profile",
    desc: "Tell us your field, experience, and what you'd like to share or learn.",
  },
  {
    icon: BookOpenText,
    title: "Share or learn",
    desc: "Publish a course, mentor a learner, or browse resources from across the diaspora.",
  },
  {
    icon: Sparkles,
    title: "Get matched",
    desc: "We connect you to people, programs, and institutions that fit your goals.",
  },
];

export function HowItWorks() {
  return (
    <section id="how" className="py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <FadeUp>
          <p className="text-sm font-medium text-primary uppercase tracking-wider">How it works</p>
          <h2 className="mt-3 text-3xl md:text-5xl font-semibold tracking-tight max-w-2xl">
            Three steps from intent to impact
          </h2>
        </FadeUp>

        <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-5">
          {steps.map((s, i) => (
            <FadeUp key={s.title} delay={i * 0.08}>
              <div className="h-full bg-card border border-border rounded-2xl p-7 shadow-[var(--shadow-card)] hover:shadow-[var(--shadow-card-hover)] hover:-translate-y-0.5 transition-all duration-300">
                <div className="flex items-center justify-between">
                  <div className="w-11 h-11 rounded-xl bg-primary/10 text-primary flex items-center justify-center">
                    <s.icon size={22} strokeWidth={1.75} />
                  </div>
                  <span className="text-sm font-medium text-muted-foreground">
                    0{i + 1}
                  </span>
                </div>
                <h3 className="mt-6 text-xl font-semibold">{s.title}</h3>
                <p className="mt-2 text-muted-foreground leading-relaxed">{s.desc}</p>
              </div>
            </FadeUp>
          ))}
        </div>
      </div>
    </section>
  );
}
