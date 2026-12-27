type Pill = { label: string; tone?: "gold" | "teal" | "plain" };
const groups: { cat: string; pills: Pill[] }[] = [
  {
    cat: "Databases & SQL",
    pills: [
      { label: "MySQL", tone: "gold" },
      { label: "SQL Joins", tone: "gold" },
      { label: "Aggregations", tone: "gold" },
      { label: "Subqueries" },
      { label: "CASE Statements" },
    ],
  },
  {
    cat: "Data Analysis",
    pills: [
      { label: "Excel", tone: "gold" },
      { label: "Pivot Tables", tone: "gold" },
      { label: "Google Sheets" },
      { label: "EDA" },
      { label: "Data Cleaning" },
      { label: "Data Wrangling" },
    ],
  },
  {
    cat: "Data Visualization & BI",
    pills: [
      { label: "Power BI", tone: "teal" },
      { label: "DAX", tone: "teal" },
      { label: "Data Modeling", tone: "teal" },
      { label: "Dashboard Dev", tone: "teal" },
      { label: "KPI Reporting", tone: "teal" },
    ],
  },
  {
    cat: "Programming & Libraries",
    pills: [
      { label: "Python", tone: "gold" },
      { label: "Pandas", tone: "gold" },
      { label: "NumPy", tone: "gold" },
      { label: "Matplotlib", tone: "gold" },
      { label: "C++" },
    ],
  },
  {
    cat: "Problem Solving",
    pills: [
      { label: "DSA", tone: "teal" },
      { label: "150+ Problems in C++", tone: "teal" },
    ],
  },
  {
    cat: "Tools & AI-Assisted Dev",
    pills: [
      { label: "GitHub" },
      { label: "MySQL Workbench" },
      { label: "VS Code" },
      { label: "Jupyter Notebook" },
      { label: "Power BI Desktop" },
      { label: "Claude" },
      { label: "Cursor" },
      { label: "Windsurf" },
      { label: "v0" },
      { label: "Lovable" },
      { label: "Prompt Engineering" },
    ],
  },
];

const pillCls = (tone?: Pill["tone"]) => {
  const base =
    "inline-block px-4 py-2 text-[0.72rem] tracking-wide border rounded-sm transition-all duration-300 will-change-transform cursor-default hover:-translate-y-0.5";
  if (tone === "gold")
    return `${base} border-gold/30 bg-gold/10 text-gold hover:border-gold/60 hover:bg-gold/20 hover:shadow-[0_8px_20px_-8px_rgba(200,169,110,0.6)]`;
  if (tone === "teal")
    return `${base} border-teal/30 bg-teal/10 text-teal hover:border-teal/60 hover:bg-teal/20 hover:shadow-[0_8px_20px_-8px_rgba(126,184,164,0.6)]`;
  return `${base} border-border bg-surface text-foreground/70 hover:border-gold/40 hover:text-foreground hover:shadow-[0_8px_20px_-8px_rgba(200,169,110,0.35)]`;
};

const fx = `
#skills { background: radial-gradient(circle at 15% 20%, rgba(232,201,126,.22), transparent 42%), radial-gradient(circle at 85% 35%, rgba(94,214,190,.18), transparent 45%), radial-gradient(circle at 50% 95%, rgba(150,120,255,.26), transparent 50%), #20222f; background-size: 150% 150%; }
#skills .grid { perspective: 1100px; }
#skills .sk-card span { color: #fbf3df; }
#skills p { color: #d8d6d0; }
#skills .sk-card div { color: #f5d98f; }
#skills .grid > div.sk-card { background: linear-gradient(145deg, rgba(255,255,255,.11), rgba(255,255,255,.04)); border-color: rgba(255,255,255,.24); border-radius: 14px; overflow: hidden; }
#skills .sk-card::before { content: ""; position: absolute; inset: 0; border-radius: inherit; padding: 2px; pointer-events: none; background: conic-gradient(from var(--sk-a), transparent 0 60%, #f5d98f 75%, #7ee8d0 85%, transparent 95%); -webkit-mask: linear-gradient(#000 0 0) content-box, linear-gradient(#000 0 0); -webkit-mask-composite: xor; mask-composite: exclude; }
@property --sk-a { syntax: "<angle>"; inherits: false; initial-value: 0deg; }
@media (prefers-reduced-motion: no-preference) {
  #skills { animation: sk-bg 10s ease-in-out infinite alternate; }
  #skills .grid > div.sk-card { animation: sk-float 6s ease-in-out infinite; }
  #skills .grid > div.sk-card:nth-child(even) { animation-delay: -3s; }
  #skills .sk-card::before { animation: sk-spin 4s linear infinite; }
}
@keyframes sk-spin { to { --sk-a: 360deg; } }
@keyframes sk-bg { to { background-position: 100% 100%; } }
@keyframes sk-float {
  0%, 100% { translate: 0 0; rotate: 1 1 0 0deg; box-shadow: 0 20px 45px -25px rgba(232,201,126,.4); }
  30% { translate: 0 -16px; rotate: 1 1 0 8deg; box-shadow: 0 40px 70px -25px rgba(232,201,126,.75); }
  70% { translate: 0 -10px; rotate: 1 -1 0 8deg; box-shadow: 0 40px 70px -25px rgba(126,232,208,.65); }
}
`;

export function Skills() {
  return (
    <section
      id="skills"
      className="relative z-10 py-32 px-6 md:px-16 border-t border-border overflow-hidden"
    >
      <style>{fx}</style>
      <div className="pointer-events-none absolute inset-0 -z-0">
        <div
          className="absolute -top-40 left-1/2 -translate-x-1/2 w-[80vw] h-[80vw] max-w-[1100px] max-h-[1100px] rounded-full opacity-40 blur-3xl"
          style={{
            background: "radial-gradient(circle, oklch(0.74 0.09 80 / 0.14), transparent 65%)",
          }}
        />
        <div
          className="absolute bottom-0 right-0 w-[45vw] h-[45vw] max-w-[700px] max-h-[700px] rounded-full opacity-30 blur-3xl"
          style={{
            background: "radial-gradient(circle, oklch(0.72 0.06 190 / 0.12), transparent 70%)",
          }}
        />
        <div
          className="absolute inset-0 opacity-[0.035]"
          style={{
            backgroundImage:
              "linear-gradient(oklch(0.74 0.09 80) 1px, transparent 1px), linear-gradient(90deg, oklch(0.74 0.09 80) 1px, transparent 1px)",
            backgroundSize: "80px 80px",
            maskImage: "radial-gradient(ellipse at center, black 40%, transparent 80%)",
          }}
        />
      </div>

      <div className="reveal relative max-w-6xl mx-auto">
        <div className="text-eyebrow text-gold/80">Expertise</div>
        <h2 className="font-display text-4xl md:text-6xl mt-3">
          SKILLS &amp; <em className="font-serif-i text-gold not-italic">Stack.</em>
        </h2>
        <p className="mt-4 text-[0.82rem] text-muted-foreground max-w-xl leading-relaxed">
          The analyst's toolkit — from raw SQL and Python wrangling to polished Power BI dashboards
          that drive decisions.
        </p>
      </div>

      <div className="reveal mt-16 grid grid-cols-1 md:grid-cols-2 gap-7 lg:gap-8 items-stretch relative max-w-6xl mx-auto">
        {groups.map((g, i) => (
          <div
            key={g.cat}
            data-cursor="hover"
            className="sk-card group relative h-full flex flex-col p-9 md:p-10 border border-border bg-card/40 backdrop-blur-md rounded-sm hover:border-gold/40 hover:-translate-y-1 transition-all duration-500 hover:shadow-[0_30px_60px_-30px_rgba(200,169,110,0.35)]"
          >
            <span className="absolute top-0 right-0 w-10 h-px bg-gradient-to-l from-gold/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
            <span className="absolute top-0 right-0 w-px h-10 bg-gradient-to-b from-gold/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />

            <div className="flex items-baseline justify-between mb-7">
              <div className="text-[0.65rem] tracking-[0.22em] uppercase text-gold/80">{g.cat}</div>
              <div className="font-display text-2xl text-gold/20 leading-none">
                {String(i + 1).padStart(2, "0")}
              </div>
            </div>

            <div className="flex flex-wrap gap-2.5">
              {g.pills.map((p) => (
                <span key={p.label} className={pillCls(p.tone)}>
                  {p.label}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
