import { ArrowRight, Globe2, Sparkles } from "lucide-react";
import { FadeUp } from "./FadeUp";
import heroImg from "@/assets/hero.jpeg";

const stats = [
  { value: "320+", label: "Experts" },
  { value: "85", label: "Courses" },
  { value: "140", label: "Opportunities" },
  { value: "24", label: "Countries" },
];

export function Hero() {
  return (
    <section id="top" className="relative overflow-hidden pt-28 md:pt-36 pb-20 md:pb-24">
      {/* Ambient background */}
      <div className="pointer-events-none absolute inset-0 bg-grid opacity-60" aria-hidden />
      <div className="pointer-events-none absolute inset-0 bg-radial-fade" aria-hidden />
      <div
        className="pointer-events-none absolute -top-32 -right-32 h-[480px] w-[480px] rounded-full blur-3xl opacity-40"
        style={{ background: "radial-gradient(circle, oklch(0.70 0.155 50 / 0.35), transparent 70%)" }}
        aria-hidden
      />

      <div className="relative mx-auto max-w-7xl px-5 md:px-8">
        <div className="grid lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left: copy */}
          <div className="lg:col-span-7">
            <FadeUp>
              <div className="inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/[0.06] px-3.5 py-1.5 text-xs font-medium text-primary">
                <span className="relative flex h-1.5 w-1.5">
                  <span className="absolute inline-flex h-full w-full rounded-full bg-primary opacity-60 animate-ping" />
                  <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-primary" />
                </span>
                Built for the Sudanese diaspora
              </div>
            </FadeUp>

            <FadeUp delay={0.08}>
              <h1 className="mt-6 text-5xl md:text-6xl lg:text-7xl font-semibold tracking-tight leading-[1.02] text-foreground">
                Sudan's <span className="font-display italic text-primary">knowledge</span><br />
                platform.
              </h1>
            </FadeUp>

            <FadeUp delay={0.16}>
              <p className="mt-6 max-w-xl text-lg text-muted-foreground leading-relaxed">
                QUDRA connects Sudanese diaspora professionals with learners, institutions,
                and opportunities back home — one shared expertise at a time.
              </p>
            </FadeUp>

            <FadeUp delay={0.22}>
              <div className="mt-8 flex flex-col sm:flex-row gap-3">
                <a
                  href="#knowledge"
                  className="group inline-flex items-center justify-center gap-2 rounded-full bg-primary px-6 py-3.5 text-sm font-medium text-primary-foreground hover:bg-primary/90 transition-colors"
                >
                  Explore the Platform
                  <ArrowRight size={16} className="transition-transform group-hover:translate-x-0.5" />
                </a>
                <a
                  href="#experts"
                  className="inline-flex items-center justify-center rounded-full border border-foreground/15 bg-card px-6 py-3.5 text-sm font-medium text-foreground hover:border-foreground/40 transition-colors"
                >
                  I'm an Expert
                </a>
              </div>
            </FadeUp>

            {/* Compact stats strip */}
            <FadeUp delay={0.3}>
              <div className="mt-12 inline-flex w-full max-w-xl items-stretch rounded-2xl border border-border bg-card/70 backdrop-blur-sm shadow-[var(--shadow-card)] overflow-hidden">
                {stats.map((s, i) => (
                  <div
                    key={s.label}
                    className={`flex-1 px-4 py-3.5 ${i > 0 ? "border-l border-border" : ""}`}
                  >
                    <div className="text-xl md:text-2xl font-semibold tracking-tight text-foreground">
                      {s.value}
                    </div>
                    <div className="mt-0.5 text-[11px] uppercase tracking-wider text-muted-foreground">
                      {s.label}
                    </div>
                  </div>
                ))}
              </div>
            </FadeUp>
          </div>

          {/* Right: visual */}
          <div className="lg:col-span-5 relative">
            <FadeUp delay={0.15}>
              <div className="relative mx-auto w-full max-w-[620px]">
                <div
                  className="absolute inset-0 rounded-[2rem] bg-gradient-to-br from-primary/15 via-transparent to-accent/15 blur-2xl"
                  aria-hidden
                />
                <div className="relative overflow-hidden rounded-[2rem] border border-border bg-card shadow-[var(--shadow-float)]">
                  <img
                    src={heroImg}
                    alt="Diaspora network connecting Sudan to professionals across the world"
                    width={1280}
                    height={1280}
                    className="block h-auto w-full"
                  />
                </div>

                {/* Floating card — live mentorship */}
                {/* <div className="absolute -left-4 md:-left-8 top-12 rounded-2xl border border-border bg-card/95 backdrop-blur px-4 py-3 shadow-[var(--shadow-float)] hidden sm:flex items-center gap-3 animate-[float_6s_ease-in-out_infinite]">
                  <div className="flex -space-x-2">
                    <img src="https://i.pravatar.cc/40?img=12" alt="" className="h-8 w-8 rounded-full ring-2 ring-card object-cover" />
                    <img src="https://i.pravatar.cc/40?img=47" alt="" className="h-8 w-8 rounded-full ring-2 ring-card object-cover" />
                    <img src="https://i.pravatar.cc/40?img=23" alt="" className="h-8 w-8 rounded-full ring-2 ring-card object-cover" />
                  </div>
                  <div>
                    <div className="text-xs font-semibold text-foreground">12 mentors live now</div>
                    <div className="text-[10px] text-muted-foreground">Across 4 time zones</div>
                  </div>
                </div> */}

                {/* Floating card — connections */}
                {/* <div className="absolute -right-3 md:-right-6 bottom-10 rounded-2xl border border-border bg-card/95 backdrop-blur px-4 py-3 shadow-[var(--shadow-float)] hidden sm:flex items-center gap-3">
                  <div className="h-9 w-9 rounded-xl bg-accent/15 text-accent flex items-center justify-center">
                    <Globe2 size={18} strokeWidth={2} />
                  </div>
                  <div>
                    <div className="text-xs font-semibold text-foreground">+38 this week</div>
                    <div className="text-[10px] text-muted-foreground">New connections</div>
                  </div>
                </div> */}

                {/* Floating chip — top right */}
                <div className="absolute -top-3 right-6 rounded-full border border-border bg-card/95 backdrop-blur px-3 py-1.5 shadow-[var(--shadow-card)] hidden md:flex items-center gap-1.5">
                  <Sparkles size={12} className="text-accent" />
                  <span className="text-[11px] font-medium text-foreground">Powered by community</span>
                </div>
              </div>
            </FadeUp>
          </div>
        </div>
      </div>

      <style>{`
        @keyframes float {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-6px); }
        }
      `}</style>
    </section>
  );
}
