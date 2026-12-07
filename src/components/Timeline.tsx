import { EnergyTimeline } from "./three/EnergyTimeline";

type Milestone = {
  year: string;
  title: string;
  org: string;
  date: string;
  desc: string;
  tone: "gold" | "teal" | "amber";
};

const milestones: Milestone[] = [
  {
    year: "2021",
    title: "Secondary (Class X) — CBSE",
    org: "CBSE Board",
    date: "2021",
    desc: "Scored 81% in the Class X CBSE board examination.",
    tone: "amber",
  },
  {
    year: "2023",
    title: "Senior Secondary (Class XII) — CBSE",
    org: "CBSE Board",
    date: "2023",
    desc: "Scored 86% in the Class XII CBSE board examination.",
    tone: "teal",
  },
  {
    year: "2023",
    title: "B.Tech — Computer Science Engineering",
    org: "Arya College of Engineering & IT · RTU",
    date: "Aug 2023 — Expected 2027",
    desc: "CGPA 9.1/10 · Coursework: DBMS, Data Structures & Algorithms, Object-Oriented Programming.",
    tone: "gold",
  },
  {
    year: "2025",
    title: "Google Data Analytics Professional Certificate",
    org: "Google · Coursera",
    date: "Completed May 2025",
    desc: "SQL, exploratory analysis, spreadsheets, and end-to-end analytics workflow.",
    tone: "teal",
  },
  {
    year: "2025",
    title: "Salesforce Programming — Virtual Internship",
    org: "TechForce Academy Australia",
    date: "Jun — Aug 2025",
    desc: "Virtual internship program covering Salesforce programming fundamentals (not an official Salesforce certification).",
    tone: "amber",
  },
];

const stats = [
  { value: "9.1", label: "CGPA", sub: "B.Tech CSE · RTU" },
  { value: "99K+", label: "Orders Analyzed", sub: "E-commerce capstone" },
  { value: "150+", label: "DSA Problems", sub: "Solved in C++" },
];


const toneStyles = {
  gold: { dot: "#e8c97e", ring: "rgba(232,201,126,0.45)", text: "text-gold" },
  teal: { dot: "#7eb8a4", ring: "rgba(126,184,164,0.45)", text: "text-teal" },
  amber: { dot: "#d9956a", ring: "rgba(217,149,106,0.45)", text: "text-[#d9956a]" },
} as const;

export function Timeline() {
  return (
    <section className="relative z-10 py-32 px-6 md:px-16 border-t border-border overflow-hidden">
      <EnergyTimeline />

      <div className="relative max-w-6xl mx-auto">
        <div className="reveal text-eyebrow text-gold/80">The Journey</div>
        <h2 className="reveal font-display text-[clamp(2.8rem,7vw,6rem)] leading-[0.92] mt-3">
          ACHIEVEMENTS &amp;
          <br />
          <em className="font-serif-i text-gold not-italic">Credentials.</em>
        </h2>
      </div>

      <div className="reveal relative max-w-6xl mx-auto mt-14 grid grid-cols-1 md:grid-cols-3 gap-px bg-border/50 border border-border rounded-sm overflow-hidden backdrop-blur-md">
        {stats.map((s) => (
          <div
            key={s.label}
            data-cursor="hover"
            className="group relative px-8 py-9 bg-background/80 hover:bg-gold/[0.04] transition-colors"
          >
            <div className="flex items-baseline gap-3">
              <span className="font-display text-6xl md:text-7xl text-gold leading-none tracking-tight">
                {s.value}
              </span>
              <span className="font-serif-i text-gold/40 text-2xl">/</span>
            </div>
            <div className="mt-4 text-[0.7rem] tracking-[0.22em] uppercase text-foreground/90">
              {s.label}
            </div>
            <div className="text-[0.7rem] text-foreground/70 mt-1">{s.sub}</div>
            <div className="absolute bottom-0 left-0 h-px w-0 bg-gradient-to-r from-gold to-transparent group-hover:w-full transition-all duration-700" />
          </div>
        ))}
      </div>

      <div className="relative max-w-6xl mx-auto mt-24 grid grid-cols-1 lg:grid-cols-[280px_1fr] gap-10">
        <div className="reveal">
          <div className="text-eyebrow text-gold/80">Chapter I</div>
          <h3 className="font-display text-4xl md:text-5xl mt-2">EDUCATION &amp;
            <br /><em className="font-serif-i text-gold not-italic">Credentials</em>
          </h3>
          <p className="text-[0.78rem] text-muted-foreground mt-4 leading-relaxed">
            A continuous arc from CBSE boards through B.Tech CSE, with self-driven certifications along the way.
          </p>
        </div>

        <div className="relative pl-10 md:pl-14">
          <div
            className="absolute left-[10px] md:left-[14px] top-2 bottom-2 w-px"
            style={{
              background:
                "linear-gradient(to bottom, transparent, oklch(0.74 0.09 80 / 0.6) 12%, oklch(0.74 0.09 80 / 0.6) 88%, transparent)",
            }}
          />
          <div
            className="absolute left-[7px] md:left-[11px] top-2 bottom-2 w-[7px] blur-md opacity-60"
            style={{
              background:
                "linear-gradient(to bottom, transparent, oklch(0.74 0.09 80 / 0.5), transparent)",
            }}
          />

          {milestones.map((m, i) => {
            const tone = toneStyles[m.tone];
            return (
              <div
                key={m.title + i}
                className="reveal relative pb-14 last:pb-0 group"
                data-cursor="hover"
              >
                <span
                  className="absolute -left-10 md:-left-14 top-1 h-5 w-5 rounded-full border-2 bg-background z-10 transition-transform group-hover:scale-125"
                  style={{
                    borderColor: tone.dot,
                    boxShadow: `0 0 0 6px ${tone.ring}, 0 0 24px ${tone.dot}`,
                  }}
                />
                <div
                  className="absolute -left-10 md:-left-14 top-9 -translate-x-1/2 ml-[10px] md:ml-[10px] text-[0.55rem] tracking-[0.18em] uppercase font-display whitespace-nowrap"
                  style={{ color: tone.dot }}
                >
                  {m.year}
                </div>

                <article
                  className="relative p-6 md:p-7 border border-border rounded-sm bg-card/40 backdrop-blur-md transition-all group-hover:border-gold/30 group-hover:-translate-y-1"
                  style={{ boxShadow: `0 30px 60px -40px ${tone.ring}` }}
                >
                  <span
                    className="absolute top-0 right-0 w-12 h-px"
                    style={{ background: `linear-gradient(to left, ${tone.dot}, transparent)` }}
                  />
                  <span
                    className="absolute top-0 right-0 w-px h-12"
                    style={{ background: `linear-gradient(to bottom, ${tone.dot}, transparent)` }}
                  />

                  <div className="text-[0.6rem] tracking-[0.22em] uppercase text-foreground/65">
                    {m.date}
                  </div>
                  <h4 className="mt-2 font-display text-2xl md:text-3xl tracking-wide">
                    {m.title}
                  </h4>
                  <div className={`mt-1.5 text-[0.78rem] font-serif-i ${tone.text}`}>
                    {m.org}
                  </div>
                  <p className="mt-3 text-[0.82rem] text-foreground/85 leading-relaxed">
                    {m.desc}
                  </p>
                </article>
              </div>
            );
          })}
        </div>
      </div>

    </section>
  );
}
