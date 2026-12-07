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

export function Skills() {
  return (
    <section
      id="skills"
      className="relative z-10 py-32 px-6 md:px-16 border-t border-border overflow-hidden"
    >
      <div className="pointer-events-none absolute inset-0 -z-0">
        <div
          className="absolute -top-40 left-1/2 -translate-x-1/2 w-[80vw] h-[80vw] max-w-[1100px] max-h-[1100px] rounded-full opacity-40 blur-3xl"
          style={{
            background:
              "radial-gradient(circle, oklch(0.74 0.09 80 / 0.14), transparent 65%)",
          }}
        />
        <div
          className="absolute bottom-0 right-0 w-[45vw] h-[45vw] max-w-[700px] max-h-[700px] rounded-full opacity-30 blur-3xl"
          style={{
            background:
              "radial-gradient(circle, oklch(0.72 0.06 190 / 0.12), transparent 70%)",
          }}
        />
        <div
          className="absolute inset-0 opacity-[0.035]"
          style={{
            backgroundImage:
              "linear-gradient(oklch(0.74 0.09 80) 1px, transparent 1px), linear-gradient(90deg, oklch(0.74 0.09 80) 1px, transparent 1px)",
            backgroundSize: "80px 80px",
            maskImage:
              "radial-gradient(ellipse at center, black 40%, transparent 80%)",
          }}
        />
      </div>

      <div className="reveal relative max-w-6xl mx-auto">
        <div className="text-eyebrow text-gold/80">Expertise</div>
        <h2 className="font-display text-4xl md:text-6xl mt-3">
          SKILLS &amp; <em className="font-serif-i text-gold not-italic">Stack.</em>
        </h2>
        <p className="mt-4 text-[0.82rem] text-muted-foreground max-w-xl leading-relaxed">
          The analyst's toolkit — from raw SQL and Python wrangling to polished
          Power BI dashboards that drive decisions.
        </p>
      </div>

      <div className="reveal mt-16 grid grid-cols-1 md:grid-cols-2 gap-7 lg:gap-8 items-stretch relative max-w-6xl mx-auto">
        {groups.map((g, i) => (
          <div
            key={g.cat}
            data-cursor="hover"
            className="group relative h-full flex flex-col p-9 md:p-10 border border-border bg-card/40 backdrop-blur-md rounded-sm hover:border-gold/40 hover:-translate-y-1 transition-all duration-500 hover:shadow-[0_30px_60px_-30px_rgba(200,169,110,0.35)]"
          >
            <span className="absolute top-0 right-0 w-10 h-px bg-gradient-to-l from-gold/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
            <span className="absolute top-0 right-0 w-px h-10 bg-gradient-to-b from-gold/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />

            <div className="flex items-baseline justify-between mb-7">
              <div className="text-[0.65rem] tracking-[0.22em] uppercase text-gold/80">
                {g.cat}
              </div>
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
