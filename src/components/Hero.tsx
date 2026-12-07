import { WireSphereHero } from "./three/WireSphereHero";

const stats = [
  { num: "9.1", lbl: "CGPA" },
  { num: "99K+", lbl: "Orders Analyzed" },
  { num: "150+", lbl: "DSA Problems" },
  { num: "'27", lbl: "Graduating" },
];

export function Hero() {
  return (
    <section className="relative min-h-screen flex flex-col items-center justify-center px-6 md:px-16 pt-32 pb-20 text-center overflow-hidden">
      <WireSphereHero />

      <div className="relative z-10 flex items-center gap-4 text-eyebrow mb-8">
        <span className="h-px w-10 bg-gold/40" />
        B.Tech CSE · Arya College · RTU · Class of 2027
        <span className="h-px w-10 bg-gold/40" />
      </div>

      <h1 className="relative z-10 font-display text-[clamp(4rem,14vw,12rem)] leading-[0.88] tracking-tight">
        ANJALI
        <br />
        RAJ
      </h1>

      <p className="relative z-10 mt-7 font-serif-i text-[clamp(1.25rem,2.6vw,1.9rem)] tracking-[0.06em] text-gold/95">
        Data Analyst
      </p>
      <p className="relative z-10 mt-4 text-sm md:text-base text-foreground/85 max-w-2xl leading-relaxed">
        SQL · Python · Excel · Power BI — Data Visualization &amp; Business Insights
      </p>
      <p className="relative z-10 mt-3 text-[0.72rem] tracking-[0.14em] uppercase text-foreground/60">
        Jaipur, Rajasthan · Open to Relocation &amp; Remote
      </p>

      <div className="relative z-10 mt-10 flex flex-wrap items-center justify-center gap-3">
        <a
          href="#projects"
          className="px-6 py-3 bg-gold text-primary-foreground text-[0.72rem] tracking-[0.18em] uppercase rounded-sm hover:bg-gold/90 transition-all"
        >
          View My Work
        </a>
        <a
          href="#resume"
          className="px-6 py-3 border border-border text-foreground/80 hover:border-gold/40 hover:text-foreground text-[0.72rem] tracking-[0.18em] uppercase rounded-sm transition-all"
        >
          Resume ↓
        </a>
        <a
          href="https://github.com/AnjaliRaj12"
          target="_blank"
          rel="noreferrer"
          className="px-6 py-3 border border-border text-foreground/80 hover:border-gold/40 hover:text-foreground text-[0.72rem] tracking-[0.18em] uppercase rounded-sm transition-all"
        >
          GitHub ↗
        </a>
      </div>

      <div className="relative z-10 mt-16 grid grid-cols-2 md:grid-cols-4 gap-10 md:gap-16">
        {stats.map((s) => (
          <div key={s.lbl} className="text-center">
            <div className="font-display text-4xl md:text-5xl text-gold">{s.num}</div>
            <div className="mt-1.5 text-[0.65rem] tracking-[0.22em] uppercase text-foreground/80">
              {s.lbl}
            </div>
          </div>
        ))}
      </div>

      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-[0.6rem] tracking-[0.22em] uppercase text-dim">
        <span className="h-10 w-px bg-gradient-to-b from-transparent to-gold/60 animate-pulse" />
        Scroll
      </div>
    </section>
  );
}
