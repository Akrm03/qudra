import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { FadeUp } from "./FadeUp";

const categories = ["All", "Health", "Technology", "Education", "Law & Policy", "Engineering"] as const;
type Category = (typeof categories)[number];

type Course = {
  id: string;
  title: string;
  expert: string;
  expertImg: number;
  modules: number;
  duration: string;
  category: Exclude<Category, "All">;
  seed: string;
};

const courses: Course[] = [
  { id: "1", title: "Community health systems in post-conflict regions", expert: "Dr. Amina Yousif", expertImg: 32, modules: 8, duration: "6h", category: "Health", seed: "health" },
  { id: "2", title: "Building scalable platforms with limited bandwidth", expert: "Mohamed El-Tahir", expertImg: 12, modules: 6, duration: "4h", category: "Technology", seed: "technology" },
  { id: "3", title: "Teaching critical thinking in Sudanese classrooms", expert: "Sara Abdelrahman", expertImg: 47, modules: 5, duration: "3h", category: "Education", seed: "education" },
  { id: "4", title: "Constitutional law for civic leaders", expert: "Dr. Khalid Hassan", expertImg: 15, modules: 7, duration: "5h", category: "Law & Policy", seed: "law" },
  { id: "5", title: "Structural engineering for arid climates", expert: "Eng. Layla Idris", expertImg: 49, modules: 9, duration: "7h", category: "Engineering", seed: "engineering" },
  { id: "6", title: "Maternal care in low-resource settings", expert: "Dr. Hala Mahmoud", expertImg: 23, modules: 6, duration: "4h", category: "Health", seed: "maternal" },
  { id: "7", title: "Intro to applied machine learning", expert: "Omar Bashir", expertImg: 7, modules: 10, duration: "8h", category: "Technology", seed: "tech2" },
  { id: "8", title: "Designing inclusive curricula", expert: "Nada Suleiman", expertImg: 44, modules: 4, duration: "3h", category: "Education", seed: "edu2" },
];

export function KnowledgeHub() {
  const [active, setActive] = useState<Category>("All");
  const visible = active === "All" ? courses : courses.filter((c) => c.category === active);

  return (
    <section id="knowledge" className="py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <FadeUp>
          <div className="flex items-end justify-between flex-wrap gap-4">
            <div>
              <p className="text-xs font-semibold text-primary uppercase tracking-[0.18em]">Knowledge Hub</p>
              <h2 className="mt-3 text-3xl md:text-5xl font-semibold tracking-tight">
                Learn from those <span className="font-display italic text-primary">who left</span>,
                <br className="hidden md:block" /> and came back to teach.
              </h2>
            </div>
            <a href="#" onClick={(e) => e.preventDefault()} className="text-sm font-medium text-foreground/80 hover:text-primary transition-colors">
              View all resources →
            </a>
          </div>
        </FadeUp>

        <FadeUp delay={0.1}>
          <div className="mt-8 flex flex-wrap gap-2">
            {categories.map((c) => (
              <button
                key={c}
                onClick={() => setActive(c)}
                className={`px-4 py-2 rounded-full text-sm font-medium border transition-all ${
                  active === c
                    ? "bg-foreground text-background border-foreground"
                    : "bg-card text-foreground/70 border-border hover:border-foreground/40 hover:text-foreground"
                }`}
              >
                {c}
              </button>
            ))}
          </div>
        </FadeUp>

        <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          <AnimatePresence mode="popLayout">
            {visible.map((c) => (
              <motion.article
                key={c.id}
                layout
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                className="group bg-card border border-border rounded-2xl overflow-hidden shadow-[var(--shadow-card)] hover:shadow-[var(--shadow-card-hover)] hover:-translate-y-1 hover:border-primary/30 transition-all duration-300 flex flex-col"
              >
                {/* Cover */}
                <div className="relative aspect-[16/10] overflow-hidden bg-muted">
                  <img
                    src={`https://picsum.photos/seed/${c.seed}/640/400`}
                    alt=""
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-foreground/40 via-transparent to-transparent" />
                  <span className="absolute top-3 left-3 inline-flex items-center rounded-full bg-card/95 backdrop-blur px-2.5 py-1 text-[11px] font-semibold text-foreground uppercase tracking-wider">
                    {c.category}
                  </span>
                </div>

                {/* Body */}
                <div className="p-5 pb-4 flex flex-col flex-1">
                  <h3 className="text-[17px] font-semibold leading-snug line-clamp-2 text-foreground group-hover:text-primary transition-colors">
                    {c.title}
                  </h3>

                  <div className="mt-3 flex items-center gap-2.5">
                    <img
                      src={`https://i.pravatar.cc/60?img=${c.expertImg}`}
                      alt=""
                      className="h-7 w-7 rounded-full object-cover ring-1 ring-border"
                    />
                    <div className="text-xs text-muted-foreground">
                      <span className="text-foreground/85 font-medium">{c.expert}</span>
                      <span className="mx-1.5 text-foreground/30">·</span>
                      {c.duration}
                    </div>
                  </div>

                  {/* Footer */}
                  <div className="mt-5 pt-4 border-t border-border flex items-center justify-between">
                    <span className="text-xs font-medium text-muted-foreground">
                      <span className="text-foreground font-semibold">{c.modules}</span> modules
                    </span>
                    <button
                      aria-label={`View ${c.title}`}
                      className="inline-flex items-center justify-center h-9 w-9 rounded-full bg-foreground/[0.04] text-foreground group-hover:bg-primary group-hover:text-primary-foreground transition-colors"
                    >
                      <ArrowUpRight size={16} strokeWidth={2.2} />
                    </button>
                  </div>
                </div>
              </motion.article>
            ))}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
