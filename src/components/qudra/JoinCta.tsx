import { FadeUp } from "./FadeUp";

export function JoinCta() {
  return (
    <section id="join" className="py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <FadeUp>
          <p className="text-sm font-medium text-primary uppercase tracking-wider">Join QUDRA</p>
          <h2 className="mt-3 text-3xl md:text-5xl font-semibold tracking-tight max-w-2xl">
            Two paths. One platform.
          </h2>
        </FadeUp>

        <div className="mt-12 grid grid-cols-1 md:grid-cols-2 gap-5">
          <FadeUp delay={0.05}>
            <div className="h-full bg-primary text-primary-foreground rounded-3xl p-8 md:p-10 flex flex-col">
              <h3 className="text-2xl md:text-3xl font-semibold">I'm an Expert</h3>
              <p className="mt-3 text-primary-foreground/85 leading-relaxed max-w-md">
                Share your skills with the next generation. Mentor, teach, or collaborate
                from wherever you are.
              </p>
              <button className="mt-8 self-start inline-flex items-center justify-center rounded-full bg-card text-foreground px-6 py-3 text-sm font-medium hover:bg-card/90 transition-colors">
                Join as an Expert
              </button>
            </div>
          </FadeUp>

          <FadeUp delay={0.12}>
            <div className="h-full bg-card border border-foreground/15 rounded-3xl p-8 md:p-10 flex flex-col">
              <h3 className="text-2xl md:text-3xl font-semibold">I'm a Learner</h3>
              <p className="mt-3 text-muted-foreground leading-relaxed max-w-md">
                Access courses, mentors, and opportunities curated for Sudanese students
                and professionals.
              </p>
              <button className="mt-8 self-start inline-flex items-center justify-center rounded-full bg-foreground text-background px-6 py-3 text-sm font-medium hover:bg-foreground/90 transition-colors">
                Join as a Learner
              </button>
            </div>
          </FadeUp>
        </div>
      </div>
    </section>
  );
}
