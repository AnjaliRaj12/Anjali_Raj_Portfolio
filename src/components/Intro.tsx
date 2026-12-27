import { useEffect, useRef, useState } from "react";

/**
 * INTRO: gold particles scatter → form "ANJALI RAJ" → explode outward.
 * 2D canvas (cheaper than WebGL for a text-mask particle effect).
 * Skippable on click / scroll.
 */
export function Intro() {
  const canvas = useRef<HTMLCanvasElement>(null);
  const [done, setDone] = useState(false);
  const [hideName, setHideName] = useState(true);

  useEffect(() => {
    if (typeof window === "undefined") return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) {
      setDone(true);
      return;
    }

    const cv = canvas.current!;
    const ctx = cv.getContext("2d")!;
    let W = (cv.width = window.innerWidth);
    let H = (cv.height = window.innerHeight);
    const onResize = () => {
      W = cv.width = window.innerWidth;
      H = cv.height = window.innerHeight;
    };
    window.addEventListener("resize", onResize);

    // Sample target positions from rendered text
    const off = document.createElement("canvas");
    off.width = W;
    off.height = H;
    const oc = off.getContext("2d")!;
    const fs = Math.min(W * 0.18, 280);
    oc.fillStyle = "#fff";
    oc.font = `${fs}px "Bebas Neue", sans-serif`;
    oc.textAlign = "center";
    oc.textBaseline = "middle";
    oc.fillText("ANJALI RAJ", W / 2, H / 2);
    const img = oc.getImageData(0, 0, W, H).data;

    const targets: { x: number; y: number }[] = [];
    const step = Math.max(4, Math.floor(W / 400));
    for (let y = 0; y < H; y += step) {
      for (let x = 0; x < W; x += step) {
        if (img[(y * W + x) * 4 + 3] > 128) targets.push({ x, y });
      }
    }

    type P = { x: number; y: number; tx: number; ty: number; vx: number; vy: number; size: number };
    const N = Math.min(targets.length, 2200);
    const parts: P[] = [];
    for (let i = 0; i < N; i++) {
      const t = targets[(Math.random() * targets.length) | 0];
      parts.push({
        x: Math.random() * W,
        y: Math.random() * H,
        tx: t.x,
        ty: t.y,
        vx: 0,
        vy: 0,
        size: 0.6 + Math.random() * 1.4,
      });
    }

    let stage: "form" | "hold" | "explode" = "form";
    const tStart = performance.now();
    let raf = 0;

    function frame(now: number) {
      const elapsed = now - tStart;
      if (stage === "form" && elapsed > 2200) {
        stage = "hold";
        setHideName(false);
      }
      if (stage === "hold" && elapsed > 3200) {
        stage = "explode";
        for (const p of parts) {
          const a = Math.atan2(p.y - H / 2, p.x - W / 2) + (Math.random() - 0.5) * 0.4;
          const s = 4 + Math.random() * 9;
          p.vx = Math.cos(a) * s;
          p.vy = Math.sin(a) * s;
        }
      }
      if (stage === "explode" && elapsed > 4400) {
        finish();
        return;
      }

      ctx.fillStyle = "rgba(0,0,0,0.22)";
      ctx.fillRect(0, 0, W, H);
      ctx.fillStyle = "rgba(200,169,110,0.85)";

      for (const p of parts) {
        if (stage === "form" || stage === "hold") {
          const dx = p.tx - p.x,
            dy = p.ty - p.y;
          p.vx = (p.vx + dx * 0.012) * 0.82;
          p.vy = (p.vy + dy * 0.012) * 0.82;
        }
        p.x += p.vx;
        p.y += p.vy;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fill();
      }
      raf = requestAnimationFrame(frame);
    }
    raf = requestAnimationFrame(frame);

    const finish = () => {
      cancelAnimationFrame(raf);
      setDone(true);
    };
    const skip = () => finish();
    window.addEventListener("click", skip, { once: true });
    window.addEventListener("wheel", skip, { once: true });
    window.addEventListener("touchstart", skip, { once: true });
    window.addEventListener("keydown", skip, { once: true });

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", onResize);
      window.removeEventListener("click", skip);
      window.removeEventListener("wheel", skip);
      window.removeEventListener("touchstart", skip);
      window.removeEventListener("keydown", skip);
    };
  }, []);

  if (done) return null;

  return (
    <div
      className="fixed inset-0 z-[1000] bg-black flex items-center justify-center overflow-hidden animate-fade-in"
      style={{ animation: "fade-in 0.4s ease" }}
    >
      <canvas ref={canvas} className="absolute inset-0 h-full w-full" />
      <div
        className={`relative z-10 text-center transition-opacity duration-500 ${hideName ? "opacity-0" : "opacity-100"}`}
      >
        <div className="text-eyebrow text-gold/70 mb-6">Introducing</div>
        <div className="font-display text-[clamp(4rem,15vw,14rem)] leading-[0.88]">
          ANJALI
          <br />
          RAJ
        </div>
        <div className="font-serif-i text-[clamp(0.95rem,1.8vw,1.25rem)] text-foreground/70 mt-3">
          Data Analyst
        </div>
      </div>
      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 text-[0.55rem] tracking-[0.3em] uppercase text-foreground/30">
        Click anywhere to skip
      </div>
    </div>
  );
}
