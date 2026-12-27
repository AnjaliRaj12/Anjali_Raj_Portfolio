import { useCallback, useEffect, useRef, useState } from "react";
import { ParallaxPlanesProjects } from "./three/ParallaxPlanesProjects";

type Project = {
  num: string;
  kind: string;
  title: string;
  desc: string;
  feats: string[];
  techs: string[];
  bar: string;
  glow: string;
  link: string;
  cta?: string;
  techTone: "gold" | "teal";
};

const primaryProjects: Project[] = [
  {
    num: "PROJECT 01",
    kind: "BUSINESS INTELLIGENCE · CAPSTONE",
    title: "E-COMMERCE SALES & CUSTOMER ANALYTICS DASHBOARD",
    desc: "End-to-end analytics on a 99K+ order Brazilian e-commerce dataset — cleaning, SQL modeling, Python EDA, and an interactive Power BI dashboard surfacing R$15M in tracked revenue.",
    feats: [
      "Cleaned & structured 99K+ orders across 5 relational tables in Excel — resolved duplicates, nulls, and format issues",
      "SQL (MySQL) with joins, aggregations & CASE logic → top 10 revenue products, 96K+ customers segmented new vs. repeat",
    ],
    techs: ["Excel", "MySQL", "Python", "Pandas", "Matplotlib", "Power BI", "DAX"],
    bar: "linear-gradient(90deg, #c8a96e, #e8c97e)",
    glow: "oklch(0.74 0.09 80 / 0.22)",
    link: "https://github.com/AnjaliRaj12/E-commerce-Analytics-Dashboard-Project",
    techTone: "gold",
  },
  {
    num: "PROJECT 02",
    kind: "DEVELOPER TOOL · CHROME EXTENSION",
    title: "SMARTCONTEXT — BROWSER CONTEXT RESTORER",
    desc: "A developer-productivity Chrome extension that captures and restores complete browser context — tabs, scroll positions, and text highlights — with a lightweight local FastAPI backend.",
    feats: [
      "Scroll & highlight restoration implemented with the chrome.scripting API",
      "Local FastAPI (Python) server persists saved contexts to disk",
    ],
    techs: ["JavaScript", "HTML/CSS", "Chrome APIs (MV3)", "Python", "FastAPI"],
    bar: "linear-gradient(90deg, #7eb8a4, #4ade80)",
    glow: "oklch(0.74 0.06 175 / 0.2)",
    link: "https://github.com/AnjaliRaj12/SmartContext-Extension",
    techTone: "teal",
  },
  {
    num: "PROJECT 03",
    kind: "PRODUCT ANALYTICS · FUNNEL & RETENTION",
    title: "GA4 E-COMMERCE FUNNEL & RETENTION ANALYSIS",
    desc: "Analysis of 4.3M GA4 events from the Google Merchandise Store — funnel, retention, attribution, and RFM — turned into three ranked, testable recommendations on a live dashboard.",
    feats: [
      "DuckDB SQL with CTEs & window functions → 41% of users who start checkout never reach payment info",
      "Recommended guest checkout + express pay — estimated +$27.3K in 92 days if the target is met",
    ],
    techs: ["SQL", "DuckDB", "Python", "HTML/CSS", "JavaScript", "Netlify"],
    bar: "linear-gradient(90deg, #c8a96e, #e8c97e)",
    glow: "oklch(0.74 0.09 80 / 0.22)",
    link: "https://ga4-growth-insights.netlify.app/",
    cta: "Live Dashboard",
    techTone: "gold",
  },
];

export function Projects() {
  const scrollerRef = useRef<HTMLDivElement>(null);
  const [canScroll, setCanScroll] = useState({ prev: false, next: true });

  const syncArrows = useCallback(() => {
    const el = scrollerRef.current;
    if (!el) return;
    const prev = el.scrollLeft > 1;
    const next = el.scrollLeft + el.clientWidth < el.scrollWidth - 1;
    setCanScroll((s) => (s.prev === prev && s.next === next ? s : { prev, next }));
  }, []);

  useEffect(() => {
    const el = scrollerRef.current;
    if (!el) return;
    syncArrows();
    const observer = new ResizeObserver(syncArrows);
    observer.observe(el);
    return () => observer.disconnect();
  }, [syncArrows]);

  const scrollByCard = (dir: -1 | 1) => {
    const el = scrollerRef.current;
    if (!el) return;
    const card = el.firstElementChild as HTMLElement | null;
    const gap = parseFloat(getComputedStyle(el).columnGap) || 0;
    const amount = (card?.offsetWidth ?? el.clientWidth) + gap;
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    el.scrollBy({ left: dir * amount, behavior: reduceMotion ? "auto" : "smooth" });
  };

  const arrowClass =
    "h-10 w-10 flex items-center justify-center border border-gold/35 text-gold rounded-sm hover:bg-gold/10 hover:border-gold/60 transition-all disabled:opacity-25 disabled:pointer-events-none focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-gold/60";

  return (
    <section
      id="projects"
      className="relative z-10 py-32 px-6 md:px-16 border-t border-border overflow-hidden"
    >
      <ParallaxPlanesProjects />

      <div className="reveal relative flex items-end justify-between gap-6 flex-wrap">
        <div>
          <div className="text-eyebrow text-gold/80">Work</div>
          <h2 className="font-display text-4xl md:text-6xl mt-2">SELECTED PROJECTS</h2>
        </div>
        <div className="flex items-center gap-2">
          <button
            type="button"
            aria-label="Previous project"
            data-cursor="hover"
            onClick={() => scrollByCard(-1)}
            disabled={!canScroll.prev}
            className={arrowClass}
          >
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
              className="h-4 w-4"
            >
              <path d="M15 5l-7 7 7 7" />
            </svg>
          </button>
          <button
            type="button"
            aria-label="Next project"
            data-cursor="hover"
            onClick={() => scrollByCard(1)}
            disabled={!canScroll.next}
            className={arrowClass}
          >
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
              className="h-4 w-4"
            >
              <path d="M9 5l7 7-7 7" />
            </svg>
          </button>
        </div>
      </div>

      <div className="mt-14 relative">
        <div
          ref={scrollerRef}
          onScroll={syncArrows}
          role="region"
          aria-label="Selected projects"
          tabIndex={0}
          className="-my-10 py-10 flex gap-7 overflow-x-auto snap-x snap-mandatory scroll-smooth [scrollbar-width:none] [&::-webkit-scrollbar]:hidden focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-gold/40 rounded-sm"
        >
          {primaryProjects.map((p) => (
            <article
              key={p.num}
              data-cursor="hover"
              className="reveal relative flex flex-col shrink-0 basis-full lg:basis-[calc((100%-1.75rem)/2)] snap-start overflow-hidden border border-border bg-card/60 backdrop-blur-md rounded-sm group transition-all hover:border-gold/30"
              style={{ boxShadow: `0 30px 80px -40px ${p.glow}` } as React.CSSProperties}
            >
              <div
                className="absolute -inset-px opacity-0 group-hover:opacity-100 transition-opacity blur-2xl -z-10"
                style={{
                  background: `radial-gradient(circle at 30% 0%, ${p.glow}, transparent 60%)`,
                }}
              />
              <div className="h-[3px]" style={{ background: p.bar }} />
              <div className="p-7 md:p-9 flex flex-col flex-1">
                <div className="text-[0.6rem] tracking-[0.22em] uppercase text-muted-foreground">
                  {p.num} · {p.kind}
                </div>
                <h3 className="mt-3 font-display text-2xl md:text-3xl leading-tight">{p.title}</h3>
                <p className="mt-4 text-sm text-foreground/80 leading-relaxed">{p.desc}</p>
                <ul className="mt-5 space-y-2.5">
                  {p.feats.map((f) => (
                    <li
                      key={f}
                      className="flex gap-2 text-[0.78rem] text-foreground/85 leading-relaxed"
                    >
                      <span className="text-gold mt-0.5">▸</span>
                      <span>{f}</span>
                    </li>
                  ))}
                </ul>
                <div className="mt-auto">
                  <div className="mt-7 flex items-center justify-between flex-wrap gap-3 pt-5 border-t border-border">
                    <div className="flex flex-wrap gap-2">
                      {p.techs.map((t) => (
                        <span
                          key={t}
                          className={`px-2.5 py-1 text-[0.65rem] tracking-wide border rounded-sm ${
                            p.techTone === "teal"
                              ? "border-teal/30 bg-teal/10 text-teal"
                              : "border-gold/30 bg-gold/10 text-gold"
                          }`}
                        >
                          {t}
                        </span>
                      ))}
                    </div>
                    <a
                      href={p.link}
                      target="_blank"
                      rel="noreferrer"
                      className="px-4 py-2 border border-gold/35 text-gold text-[0.68rem] tracking-[0.16em] uppercase rounded-sm hover:bg-gold/10 hover:border-gold/60 transition-all"
                    >
                      {p.cta ?? "GitHub"} ↗
                    </a>
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
