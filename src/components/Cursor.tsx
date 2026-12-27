import { useEffect, useRef, useState } from "react";

export function Cursor() {
  const dot = useRef<HTMLDivElement>(null);
  const ring = useRef<HTMLDivElement>(null);
  const [hover, setHover] = useState(false);
  const [enabled, setEnabled] = useState(false);

  useEffect(() => {
    if (typeof window === "undefined") return;
    const mq = window.matchMedia("(hover: hover) and (pointer: fine)");
    setEnabled(mq.matches);
  }, []);

  useEffect(() => {
    if (!enabled) return;
    let raf = 0;
    let mx = window.innerWidth / 2;
    let my = window.innerHeight / 2;
    let rx = mx,
      ry = my;

    const onMove = (e: MouseEvent) => {
      mx = e.clientX;
      my = e.clientY;
      if (dot.current)
        dot.current.style.transform = `translate(${mx}px, ${my}px) translate(-50%,-50%)`;
      const t = e.target as HTMLElement;
      const isLink = !!t.closest("a, button, [data-cursor='hover']");
      setHover(isLink);
    };

    const loop = () => {
      rx += (mx - rx) * 0.18;
      ry += (my - ry) * 0.18;
      if (ring.current)
        ring.current.style.transform = `translate(${rx}px, ${ry}px) translate(-50%,-50%)`;
      raf = requestAnimationFrame(loop);
    };
    loop();
    window.addEventListener("mousemove", onMove);
    return () => {
      window.removeEventListener("mousemove", onMove);
      cancelAnimationFrame(raf);
    };
  }, [enabled]);

  if (!enabled) return null;
  return (
    <>
      <div
        ref={dot}
        aria-hidden
        className="fixed left-0 top-0 z-[9999] h-2.5 w-2.5 rounded-full pointer-events-none"
        style={{ background: "var(--color-gold)", mixBlendMode: "difference" }}
      />
      <div
        ref={ring}
        aria-hidden
        className="fixed left-0 top-0 z-[9998] rounded-full pointer-events-none transition-[width,height,border-color] duration-200"
        style={{
          width: hover ? 64 : 42,
          height: hover ? 64 : 42,
          border: `1px solid oklch(0.74 0.09 80 / ${hover ? 0.7 : 0.4})`,
        }}
      />
    </>
  );
}
