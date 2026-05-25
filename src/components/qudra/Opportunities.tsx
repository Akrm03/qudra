import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { FadeUp } from "./FadeUp";

const types = ["All", "Mentorship", "Training", "Collaboration"] as const;
type Type = (typeof types)[number];

type Opportunity = {
  id: string;
  title: string;
  desc: string;
  type: Exclude<Type, "All">;
  seed: string;
};

const opportunities: Opportunity[] = [
  { id: "1", title: "Mentor a final-year medical student", desc: "8-week 1:1 mentorship with a Khartoum medical school student.", type: "Mentorship", seed: "mentor" },
  { id: "2", title: "Workshop: Modern web development", desc: "Co-deliver a 3-day intensive for early-career developers in Sudan.", type: "Training", seed: "training" },
  { id: "3", title: "Research collaboration on solar microgrids", desc: "Join a cross-border team studying off-grid energy in Darfur.", type: "Collaboration", seed: "collab" },
  { id: "4", title: "Pro-bono legal mentorship", desc: "Guide young lawyers navigating civic and constitutional cases.", type: "Mentorship", seed: "law-mentor" },
  { id: "5", title: "Teach a bootcamp on data literacy", desc: "Two weekends of training for NGO and policy researchers.", type: "Training", seed: "data" },
  { id: "6", title: "Co-author a public health report", desc: "Help shape a regional brief on maternal and child health outcomes.", type: "Collaboration", seed: "report" },
];

export function Opportunities() {
  const [active, setActive] = useState<Type>("All");
  const visible = active === "All" ? opportunities : opportunities.filter((o) => o.type === active);

  return (
    <section id="opportunities" className="py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <FadeUp>
          <p className="text-sm font-medium text-primary uppercase tracking-wider">Opportunities</p>
          <h2 className="mt-3 text-3xl md:text-5xl font-semibold tracking-tight">Open opportunities</h2>
        </FadeUp>

        <FadeUp delay={0.1}>
          <div className="mt-8 flex flex-wrap gap-2">
            {types.map((t) => (
              <button
                key={t}
                onClick={() => setActive(t)}
                className={`px-4 py-2 rounded-full text-sm font-medium border transition-colors ${
                  active === t
                    ? "bg-primary text-primary-foreground border-primary"
                    : "bg-card text-foreground/80 border-border hover:border-foreground/40"
                }`}
              >
                {t}
              </button>
            ))}
          </div>
        </FadeUp>

        <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          <AnimatePresence mode="popLayout">
            {visible.map((o) => (
              <motion.article
                key={o.id}
                layout
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                className="bg-card border border-border rounded-2xl overflow-hidden shadow-[var(--shadow-card)] hover:shadow-[var(--shadow-card-hover)] hover:-translate-y-1 transition-all duration-300 flex flex-col"
              >
                <img
                  src={`https://picsum.photos/seed/${o.seed}/400/200`}
                  alt=""
                  loading="lazy"
                  className="w-full h-[120px] object-cover"
                />
                <div className="p-5 flex flex-col flex-1">
                  <span className="self-start inline-flex items-center rounded-full bg-primary/10 px-2.5 py-1 text-xs font-medium text-primary">
                    {o.type}
                  </span>
                  <h3 className="mt-3 text-lg font-semibold leading-snug">{o.title}</h3>
                  <p className="mt-2 text-sm text-muted-foreground">{o.desc}</p>
                  <button className="mt-5 self-start inline-flex items-center text-sm font-medium text-foreground border border-border rounded-full px-4 py-2 hover:bg-primary hover:text-primary-foreground hover:border-primary transition-colors">
                    Apply
                  </button>
                </div>
              </motion.article>
            ))}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
