import { cn } from "@/lib/cn";

/** Slow-drifting blurred colour fields. Purely decorative. */
export default function Aurora({ className }: { className?: string }) {
  return (
    <div aria-hidden className={cn("pointer-events-none absolute inset-0 overflow-hidden", className)}>
      <div className="absolute -left-[10%] -top-[20%] h-[55vmax] w-[55vmax] animate-drift rounded-full bg-[radial-gradient(circle_at_center,rgba(124,92,255,0.35),transparent_60%)] blur-3xl" />
      <div className="absolute -right-[15%] top-[5%] h-[50vmax] w-[50vmax] animate-drift-slow rounded-full bg-[radial-gradient(circle_at_center,rgba(244,114,182,0.22),transparent_60%)] blur-3xl" />
      <div className="absolute bottom-[-30%] left-[25%] h-[45vmax] w-[45vmax] animate-drift rounded-full bg-[radial-gradient(circle_at_center,rgba(253,186,116,0.14),transparent_60%)] blur-3xl [animation-delay:-8s]" />
    </div>
  );
}
