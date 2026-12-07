import { useEffect, useState } from "react";

const links = [
  { href: "#skills", label: "Skills" },
  { href: "#projects", label: "Projects" },
  { href: "#resume", label: "Resume" },
  { href: "#contact", label: "Contact" },
];

export function Nav() {
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 30);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <nav
      className={`fixed inset-x-0 top-0 z-50 flex items-center justify-between px-6 md:px-16 transition-all duration-300 ${
        scrolled ? "py-3 bg-background/70 backdrop-blur-xl border-b border-border" : "py-5"
      }`}
    >
      <a href="#" className="font-display text-2xl tracking-wider text-foreground">
        A<span className="font-serif-i text-gold">.</span>R
      </a>
      <ul className="hidden md:flex items-center gap-9 text-[0.72rem] tracking-[0.18em] uppercase text-muted-foreground">
        {links.map((l) => (
          <li key={l.href}>
            <a
              href={l.href}
              className="relative transition-colors hover:text-foreground after:absolute after:left-0 after:-bottom-1 after:h-px after:w-0 after:bg-gold after:transition-all hover:after:w-full"
            >
              {l.label}
            </a>
          </li>
        ))}
      </ul>
      <a
        href="mailto:raanjali123@gmail.com"
        className="text-[0.7rem] tracking-[0.18em] uppercase px-4 py-2 border border-gold/40 text-gold hover:bg-gold hover:text-primary-foreground transition-all rounded-sm"
      >
        Hire Me
      </a>
    </nav>
  );
}
