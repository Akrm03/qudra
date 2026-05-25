import { useState } from "react";

const links = [
  { label: "Knowledge Hub", href: "#knowledge" },
  { label: "Experts", href: "#experts" },
  { label: "Opportunities", href: "#opportunities" },
  { label: "About", href: "#about" },
];

export function Footer() {
  const [lang, setLang] = useState<"EN" | "AR">("EN");
  return (
    <footer id="about" className="border-t border-border bg-background">
      <div className="mx-auto max-w-7xl px-5 md:px-8 py-14 grid grid-cols-1 md:grid-cols-3 gap-10 md:items-start">
        <div>
          <div className="text-xl font-bold tracking-tight">QUDRA</div>
          <p className="mt-3 text-sm text-muted-foreground max-w-sm leading-relaxed">
            Connecting Sudanese diaspora expertise with the people and institutions who
            need it most.
          </p>
        </div>

        <ul className="flex flex-wrap md:justify-center gap-x-6 gap-y-2 text-sm">
          {links.map((l) => (
            <li key={l.href}>
              <a href={l.href} className="text-foreground/80 hover:text-primary transition-colors">
                {l.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="md:justify-self-end">
          <div className="inline-flex items-center text-xs font-medium text-muted-foreground border border-border rounded-full overflow-hidden">
            {(["EN", "AR"] as const).map((l) => (
              <button
                key={l}
                onClick={() => setLang(l)}
                className={`px-3 py-1.5 transition-colors ${
                  lang === l ? "bg-foreground text-background" : "hover:text-foreground"
                }`}
              >
                {l}
              </button>
            ))}
          </div>
        </div>
      </div>
      <div className="border-t border-border">
        <div className="mx-auto max-w-7xl px-5 md:px-8 py-5 text-xs text-muted-foreground">
          © {new Date().getFullYear()} QUDRA. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
