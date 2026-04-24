import { type CSSProperties, type MouseEvent, useCallback, useEffect, useRef } from "react";

type HoloCardProps = {
  src?: string;
  alt?: string;
  className?: string;
  maxTilt?: number;
};

export default function HoloCard({ src, alt = "card image", className = "", maxTilt = 4 }: HoloCardProps) {
  const holoRef = useRef<HTMLDivElement | null>(null);
  const holoFrameRef = useRef<number | null>(null);
  const holoPendingRef = useRef<{ rotateX: number; rotateY: number; x: number; y: number } | null>(null);

  const applyHoloStyles = useCallback(() => {
    if (!holoRef.current || !holoPendingRef.current) return;
    const { rotateX, rotateY, x, y } = holoPendingRef.current;
    holoRef.current.style.setProperty("--holo-rotate-x", `${rotateX}deg`);
    holoRef.current.style.setProperty("--holo-rotate-y", `${rotateY}deg`);
    holoRef.current.style.setProperty("--holo-x", `${x}px`);
    holoRef.current.style.setProperty("--holo-y", `${y}px`);
  }, []);

  const handleHoloMove = useCallback((event: MouseEvent<HTMLDivElement>) => {
    if (!holoRef.current) return;
    const rect = holoRef.current.getBoundingClientRect();
    const x = event.clientX - rect.left;
    const y = event.clientY - rect.top;
    const px = Math.min(Math.max(x / rect.width, 0), 1);
    const py = Math.min(Math.max(y / rect.height, 0), 1);
    const rotateX = (0.5 - py) * maxTilt;
    const rotateY = (px - 0.5) * maxTilt;
    holoPendingRef.current = { rotateX, rotateY, x, y };
    if (holoFrameRef.current === null) {
      holoFrameRef.current = window.requestAnimationFrame(() => {
        applyHoloStyles();
        holoFrameRef.current = null;
      });
    }
  }, [applyHoloStyles, maxTilt]);

  const handleHoloLeave = useCallback(() => {
    if (holoFrameRef.current !== null) {
      window.cancelAnimationFrame(holoFrameRef.current);
      holoFrameRef.current = null;
    }
    holoPendingRef.current = null;
    if (!holoRef.current) return;
    holoRef.current.style.setProperty("--holo-rotate-x", "0deg");
    holoRef.current.style.setProperty("--holo-rotate-y", "0deg");
    holoRef.current.style.setProperty("--holo-x", "50%");
    holoRef.current.style.setProperty("--holo-y", "50%");
  }, []);

  useEffect(() => {
    return () => {
      if (holoFrameRef.current !== null) window.cancelAnimationFrame(holoFrameRef.current);
    };
  }, []);

  const baseStyle = {
    "--holo-rotate-x": "0deg",
    "--holo-rotate-y": "0deg",
    "--holo-x": "50%",
    "--holo-y": "50%",
  } as CSSProperties & Record<string, string>;

  return (
    <div
      ref={holoRef}
      onMouseMove={handleHoloMove}
      onMouseLeave={handleHoloLeave}
      className={`group relative aspect-square perspective-[900px] ${className}`}
      style={baseStyle}
    >
      <div
        className="relative h-full w-full transition-transform duration-200 ease-out will-change-transform transform-3d rounded-[16px]"
        style={{ transform: "rotateX(var(--holo-rotate-x)) rotateY(var(--holo-rotate-y))" }}
      >
        <div className="pointer-events-none absolute -inset-px bg-[linear-gradient(to_bottom_right,var(--color-neutral-400)_0%,var(--color-neutral-800)_35%,var(--color-neutral-800)_65%,var(--color-neutral-400)_100%)] opacity-40 transition-opacity duration-200 group-hover:opacity-60 rounded-[16px]" />
        <img className="relative z-10 h-full w-full object-cover rounded-[16px]" src={src} alt={alt} />
        <div
          className="pointer-events-none absolute inset-0 z-20 opacity-0 transition-opacity duration-200 group-hover:opacity-100 rounded-[16px]"
          style={{
            background: "radial-gradient(560px circle at var(--holo-x) var(--holo-y), rgba(255,255,255,0.2), rgba(255,255,255,0.04) 38%, rgba(255,255,255,0) 62%)",
            mixBlendMode: "screen",
          }}
        />
        <div
          className="pointer-events-none absolute inset-0 z-20 opacity-0 transition-opacity duration-200 group-hover:opacity-100 rounded-[16px]"
          style={{
            background: "linear-gradient(125deg, rgba(0,255,255,0.07), rgba(255,0,255,0.08), rgba(255,255,0,0.05))",
            mixBlendMode: "color-dodge",
          }}
        />
      </div>
    </div>
  );
}
