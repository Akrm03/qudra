import { MessageCircle } from "lucide-react";
import { FadeUp } from "./FadeUp";

const experts = [
  { name: "Dr. Amina Yousif", field: "Public Health", country: "United Kingdom", flag: "🇬🇧", img: 32, tags: ["Mentorship", "Research"], available: true },
  { name: "Mohamed El-Tahir", field: "Software Engineering", country: "Canada", flag: "🇨🇦", img: 12, tags: ["Teaching", "1:1"], available: true },
  { name: "Sara Abdelrahman", field: "Education Policy", country: "Qatar", flag: "🇶🇦", img: 47, tags: ["Curriculum"], available: false },
  { name: "Dr. Khalid Hassan", field: "Constitutional Law", country: "United States", flag: "🇺🇸", img: 15, tags: ["Pro-bono", "Mentorship"], available: true },
  { name: "Eng. Layla Idris", field: "Civil Engineering", country: "Germany", flag: "🇩🇪", img: 49, tags: ["Research"], available: true },
  { name: "Omar Bashir", field: "Machine Learning", country: "UAE", flag: "🇦🇪", img: 7, tags: ["Teaching"], available: false },
  { name: "Dr. Hala Mahmoud", field: "Maternal Health", country: "Egypt", flag: "🇪🇬", img: 23, tags: ["Clinical"], available: true },
  { name: "Nada Suleiman", field: "Curriculum Design", country: "Kenya", flag: "🇰🇪", img: 44, tags: ["Mentorship"], available: true },
];

export function Experts() {
  return (
    <section id="experts" className="py-20 md:py-28 bg-foreground/[0.02]">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <FadeUp>
          <div className="flex items-end justify-between flex-wrap gap-4">
            <div>
              <p className="text-xs font-semibold text-primary uppercase tracking-[0.18em]">Expert Registry</p>
              <h2 className="mt-3 text-3xl md:text-5xl font-semibold tracking-tight">
                Diaspora professionals,<br className="hidden md:block" />
                <span className="font-display italic text-primary">one connection away.</span>
              </h2>
            </div>
            <a href="#" onClick={(e) => e.preventDefault()} className="text-sm font-medium text-foreground/80 hover:text-primary transition-colors">
              Browse all experts →
            </a>
          </div>
        </FadeUp>

        <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
          {experts.map((e, i) => (
            <FadeUp key={e.name} delay={(i % 4) * 0.05}>
              <article className="group relative bg-card border border-border rounded-2xl p-5 shadow-[var(--shadow-card)] hover:shadow-[var(--shadow-card-hover)] hover:-translate-y-1 hover:border-primary/30 transition-all duration-300 flex flex-col h-full">
                {/* Decorative gradient header */}
                <div className="absolute inset-x-0 top-0 h-20 rounded-t-2xl bg-gradient-to-br from-primary/10 via-primary/5 to-accent/10" aria-hidden />

                {/* Profile picture */}
                <div className="relative flex justify-center pt-3">
                  <div className="relative">
                    <img
                      src={`https://i.pravatar.cc/200?img=${e.img}`}
                      alt={e.name}
                      loading="lazy"
                      className="h-24 w-24 rounded-full object-cover ring-4 ring-card shadow-md"
                    />
                    {e.available && (
                      <span className="absolute bottom-1 right-1 flex items-center justify-center h-5 w-5 rounded-full bg-card">
                        <span className="h-3 w-3 rounded-full bg-emerald-500 ring-2 ring-card" />
                      </span>
                    )}
                  </div>
                </div>

                {/* Info */}
                <div className="relative mt-4 text-center">
                  <h3 className="text-base font-semibold text-foreground leading-snug">{e.name}</h3>
                  <p className="mt-1 text-sm font-medium text-primary">{e.field}</p>
                  <p className="mt-1 text-xs text-muted-foreground">
                    <span className="mr-1">{e.flag}</span>{e.country}
                  </p>
                </div>

                {/* Tags */}
                <div className="relative mt-4 flex flex-wrap gap-1.5 justify-center min-h-[26px]">
                  {e.tags.map((t) => (
                    <span
                      key={t}
                      className="inline-flex items-center rounded-full bg-foreground/[0.05] px-2.5 py-0.5 text-[11px] font-medium text-foreground/75"
                    >
                      {t}
                    </span>
                  ))}
                </div>

                {/* CTA */}
                <button className="relative mt-5 w-full inline-flex items-center justify-center gap-1.5 rounded-full border border-border bg-card px-4 py-2.5 text-sm font-medium text-foreground hover:bg-primary hover:text-primary-foreground hover:border-primary transition-colors">
                  <MessageCircle size={14} strokeWidth={2} />
                  Connect
                </button>
              </article>
            </FadeUp>
          ))}
        </div>
      </div>
    </section>
  );
}
