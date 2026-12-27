import { SonarContact } from "./three/SonarContact";

const EMAIL = "anjali.raj.eng@gmail.com";

const links = [
  { ic: "✉", label: EMAIL, href: `mailto:${EMAIL}` },
  { ic: "in", label: "LinkedIn", href: "https://linkedin.com/in/anjali-raj-7836a92a3" },
  { ic: "⌥", label: "GitHub", href: "https://github.com/AnjaliRaj12" },
  { ic: "☎", label: "+91 8936833463", href: "tel:+918936833463" },
  { ic: "◎", label: "Jaipur, Rajasthan", href: "#" },
];

export function Contact() {
  return (
    <section
      id="contact"
      className="relative z-10 py-32 px-6 md:px-16 border-t border-border text-center overflow-hidden"
    >
      <SonarContact />
      <div
        className="absolute inset-0 pointer-events-none -z-0"
        style={{
          background:
            "radial-gradient(ellipse at center, oklch(0.74 0.09 80 / 0.06) 0%, transparent 65%)",
        }}
      />

      <div className="reveal text-eyebrow text-gold/80 relative">Let's Connect</div>
      <h2 className="reveal relative font-display text-[clamp(3rem,8vw,7rem)] leading-[0.92] mt-3">
        READY TO BUILD
        <br />
        SOMETHING <em className="font-serif-i text-gold not-italic">Great?</em>
      </h2>
      <p className="reveal relative font-serif-i text-lg text-muted-foreground mt-6">
        Open to internships, full-time roles &amp; exciting collaborations · Jaipur · Open to
        relocation &amp; remote.
      </p>

      <div className="reveal relative mt-10 flex flex-wrap items-center justify-center gap-3">
        {links.map((l) => (
          <a
            key={l.label}
            href={l.href}
            target={l.href.startsWith("http") ? "_blank" : undefined}
            rel="noreferrer"
            data-cursor="hover"
            className="flex items-center gap-2 px-5 py-3 border border-border text-muted-foreground hover:text-foreground hover:border-gold/40 rounded-sm text-[0.76rem] tracking-[0.06em] transition-all"
          >
            <span className="text-gold">{l.ic}</span>
            {l.label}
          </a>
        ))}
      </div>

      <a
        href={`mailto:${EMAIL}`}
        className="reveal relative inline-block mt-10 px-8 py-3.5 bg-gold text-primary-foreground text-[0.72rem] tracking-[0.18em] uppercase rounded-sm hover:bg-gold/90 transition-all"
      >
        Get In Touch
      </a>
    </section>
  );
}

export function Footer() {
  return (
    <footer className="px-6 md:px-16 py-6 border-t border-border flex flex-col md:flex-row justify-between gap-2 text-[0.65rem] text-dim">
      <span>© 2026 Anjali Raj · Designed with intention.</span>
      <span>B.Tech CSE · Data Analyst</span>
    </footer>
  );
}
