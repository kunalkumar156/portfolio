import { useRef, type ReactNode, type PointerEvent } from "react";
import { cn } from "@/lib/cn";

type Props = { children: ReactNode; className?: string; color?: string };

/** A panel with a soft light that follows the pointer. */
export default function Spotlight({ children, className, color = "rgba(167,139,250,0.16)" }: Props) {
  const ref = useRef<HTMLDivElement>(null);

  function onMove(e: PointerEvent<HTMLDivElement>) {
    const el = ref.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    el.style.setProperty("--x", `${e.clientX - r.left}px`);
    el.style.setProperty("--y", `${e.clientY - r.top}px`);
  }

  return (
    <div
      ref={ref}
      onPointerMove={onMove}
      className={cn("panel group/spot overflow-hidden", className)}
      style={{ ["--spot" as string]: color }}
    >
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-500 group-hover/spot:opacity-100"
        style={{
          background: "radial-gradient(420px circle at var(--x, 50%) var(--y, 50%), var(--spot), transparent 65%)",
        }}
      />
      {children}
    </div>
  );
}
