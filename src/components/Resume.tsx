import portrait from "@/assets/anjali-blazer.jpg";
import resumeUrl from "@/assets/Anjali_Raj_Resume.pdf";
import resumePage from "@/assets/resume-page1.jpg";
import { InkNebulaResume } from "./three/InkNebulaResume";

export function Resume() {
  return (
    <section
      id="resume"
      className="relative z-10 py-32 px-6 md:px-16 border-t border-border overflow-hidden"
    >
      <InkNebulaResume />

      <div className="reveal relative max-w-6xl mx-auto">
        <div className="text-eyebrow text-gold/80">Resume</div>
        <h2 className="font-display text-4xl md:text-6xl mt-2">CURRICULUM VITAE</h2>
        <p className="mt-4 text-[0.82rem] text-muted-foreground max-w-lg leading-relaxed">
          The official PDF — preview below, or download a copy.
        </p>
      </div>

      <div className="relative max-w-6xl mx-auto mt-12 grid grid-cols-1 lg:grid-cols-[1.4fr_1fr] gap-10 items-start">
        {/* PDF PREVIEW — page one, no inner scroll */}
        <div className="reveal">
          <div className="rounded-sm overflow-hidden border border-gold/25 shadow-[0_60px_120px_-40px_rgba(0,0,0,0.6)] bg-[#fbf9f4]">
            <div className="h-1 gold-gradient" />
            <img
              src={resumePage}
              alt="Anjali Raj — resume, page one"
              className="block w-full aspect-[1/1.414] object-contain bg-[#fbf9f4]"
              loading="lazy"
            />
          </div>

          <div className="mt-6 flex flex-wrap gap-3">
            <a
              href={resumeUrl}
              download="Anjali_Raj_Resume.pdf"
              className="px-6 py-3 bg-gold text-primary-foreground text-[0.72rem] tracking-[0.18em] uppercase rounded-sm hover:bg-gold/90 transition-all"
            >
              Download PDF ↓
            </a>
            <a
              href={resumeUrl}
              target="_blank"
              rel="noreferrer"
              className="px-6 py-3 border border-border text-foreground/80 hover:border-gold/40 hover:text-foreground text-[0.72rem] tracking-[0.18em] uppercase rounded-sm transition-all"
            >
              Open in New Tab ↗
            </a>
          </div>
        </div>

        {/* PHOTO COLUMN */}
        <aside className="reveal lg:sticky lg:top-28 self-start">
          <div className="relative overflow-hidden rounded-sm shadow-[0_40px_80px_rgba(0,0,0,0.5)] border border-border">
            <img
              src={portrait}
              alt="Portrait of Anjali Raj"
              className="block w-full aspect-[3/4] object-cover"
              style={{ animation: "float-up 7s ease-in-out infinite alternate" }}
              loading="lazy"
            />
            <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-background/70" />
            <div className="absolute top-4 right-4 px-3 py-2 bg-background/70 border border-gold/25 rounded-sm backdrop-blur-md text-center">
              <div className="font-display text-2xl text-gold leading-none">9.1</div>
              <div className="text-[0.55rem] tracking-[0.18em] uppercase text-foreground/70 mt-1">
                CGPA
              </div>
            </div>
            <div className="absolute bottom-6 left-5">
              <div className="font-display text-2xl text-foreground/90 tracking-wider">
                ANJALI RAJ
              </div>
              <div className="font-serif-i text-sm text-gold/85 mt-0.5">Data Analyst</div>
            </div>
          </div>

          <div className="mt-6 p-5 border border-border rounded-sm bg-card/40 backdrop-blur-md text-[0.75rem] text-foreground/80 space-y-2">
            <div className="text-[0.6rem] tracking-[0.22em] uppercase text-gold/80 mb-2">
              Quick Contact
            </div>
            <a
              href="mailto:anjali.raj.eng@gmail.com"
              className="block hover:text-gold transition-colors truncate"
            >
              ✉ anjali.raj.eng@gmail.com
            </a>
            <a href="tel:+918936833463" className="block hover:text-gold transition-colors">
              ☎ +91 8936833463
            </a>
            <a
              href="https://linkedin.com/in/anjali-raj-7836a92a3"
              target="_blank"
              rel="noreferrer"
              className="block hover:text-gold transition-colors"
            >
              in LinkedIn
            </a>
            <a
              href="https://github.com/AnjaliRaj12"
              target="_blank"
              rel="noreferrer"
              className="block hover:text-gold transition-colors"
            >
              ⌥ github.com/AnjaliRaj12
            </a>
            <div className="text-foreground/70">
              ◎ Jaipur, Rajasthan · Open to Relocation &amp; Remote
            </div>
          </div>
        </aside>
      </div>
    </section>
  );
}
