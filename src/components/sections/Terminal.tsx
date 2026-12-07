import { useEffect, useState } from "react";
import { useReducedMotion } from "framer-motion";
import { cn } from "@/lib/cn";

type Line =
  | { kind: "cmd"; text: string }
  | { kind: "ok" | "fail"; label: string; value: string }
  | { kind: "result"; text: string };

const SCRIPT: Line[] = [
  { kind: "cmd", text: "harbor run --agent oracle" },
  { kind: "ok", label: "oracle solution", value: "reward 1.000" },
  { kind: "ok", label: "no-op baseline", value: "reward 0.000" },
  { kind: "cmd", text: "harbor run --agent frontier -k 5" },
  { kind: "fail", label: "trial 1 / 5", value: "reward 0.000" },
  { kind: "fail", label: "trial 2 / 5", value: "reward 0.000" },
  { kind: "fail", label: "trial 3 / 5", value: "reward 0.000" },
  { kind: "fail", label: "trial 4 / 5", value: "reward 0.000" },
  { kind: "fail", label: "trial 5 / 5", value: "reward 0.000" },
  { kind: "result", text: "pass@5 = 0/5  →  difficulty gate cleared" },
];

/** A looping, illustrative benchmark run: the oracle passes, every frontier trial fails. */
export default function Terminal({ className }: { className?: string }) {
  const reduce = useReducedMotion();
  const [shown, setShown] = useState(0);
  const [typed, setTyped] = useState(0);

  useEffect(() => {
    if (reduce) {
      setShown(SCRIPT.length);
      return;
    }
    let timer: number;
    const current = SCRIPT[shown];

    if (shown >= SCRIPT.length) {
      timer = window.setTimeout(() => {
        setShown(0);
        setTyped(0);
      }, 5200);
    } else if (current.kind === "cmd" && typed < current.text.length) {
      timer = window.setTimeout(() => setTyped((t) => t + 1), 28 + Math.random() * 40);
    } else {
      const pause = current.kind === "cmd" ? 420 : current.kind === "result" ? 500 : 260;
      timer = window.setTimeout(() => {
        setShown((s) => s + 1);
        setTyped(0);
      }, pause);
    }
    return () => window.clearTimeout(timer);
  }, [shown, typed, reduce]);

  return (
    <div
      className={cn(
        "w-full overflow-hidden rounded-2xl border border-white/10 bg-ink-900/80 font-mono text-[11.5px] leading-[1.75] shadow-[0_30px_80px_-20px_rgba(0,0,0,0.9)] backdrop-blur-xl",
        className,
      )}
      role="img"
      aria-label="Illustration of a benchmark run: the reference solution scores 1.0, and five frontier-model trials all score 0."
    >
      <div className="flex items-center gap-2 border-b border-white/[0.06] px-4 py-2.5">
        <span className="h-2.5 w-2.5 rounded-full bg-[#ff5f57]/80" />
        <span className="h-2.5 w-2.5 rounded-full bg-[#febc2e]/80" />
        <span className="h-2.5 w-2.5 rounded-full bg-[#28c840]/80" />
        <span className="ml-2 text-[10px] text-fog-dim">~/benchmarks/task-042 — zsh</span>
      </div>
      <div className="min-h-[244px] px-4 py-3" aria-hidden>
        {SCRIPT.slice(0, Math.min(shown + 1, SCRIPT.length)).map((line, i) => {
          const isCurrent = i === shown;
          if (line.kind === "cmd") {
            const text = isCurrent ? line.text.slice(0, typed) : line.text;
            return (
              <div key={i} className="text-fog">
                <span className="text-aura-violet">❯</span> {text}
                {isCurrent ? <span className="ml-px inline-block h-3.5 w-[7px] translate-y-[2px] animate-blink bg-fog/80" /> : null}
              </div>
            );
          }
          if (isCurrent) return null;
          if (line.kind === "result") {
            return (
              <div key={i} className="mt-1 border-t border-dashed border-white/10 pt-1.5">
                <span className="text-aura font-medium">{line.text}</span>
              </div>
            );
          }
          return (
            <div key={i} className="flex justify-between gap-4">
              <span className={line.kind === "ok" ? "text-aura-mint" : "text-aura-pink"}>
                {line.kind === "ok" ? "✓" : "✗"} <span className="text-fog-muted">{line.label}</span>
              </span>
              <span className="text-fog-dim">{line.value}</span>
            </div>
          );
        })}
        {shown >= SCRIPT.length ? (
          <div className="text-fog">
            <span className="text-aura-violet">❯</span>{" "}
            <span className="inline-block h-3.5 w-[7px] translate-y-[2px] animate-blink bg-fog/80" />
          </div>
        ) : null}
      </div>
    </div>
  );
}
