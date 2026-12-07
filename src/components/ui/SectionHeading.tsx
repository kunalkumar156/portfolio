import type { ReactNode } from "react";
import Reveal from "./Reveal";

type Props = {
  index: string;
  label: string;
  title: ReactNode;
  intro?: ReactNode;
};

export default function SectionHeading({ index, label, title, intro }: Props) {
  return (
    <div className="mb-14 grid gap-6 md:mb-20 md:grid-cols-12 md:items-end">
      <Reveal className="md:col-span-7">
        <p className="eyebrow mb-5 flex items-center gap-3">
          <span className="text-aura-violet">{index}</span>
          <span className="h-px w-8 bg-white/15" />
          {label}
        </p>
        <h2 className="text-balance text-4xl font-medium leading-[1.02] tracking-tightest text-fog sm:text-5xl md:text-6xl">
          {title}
        </h2>
      </Reveal>
      {intro ? (
        <Reveal delay={0.1} className="md:col-span-5">
          <p className="text-pretty text-base leading-relaxed text-fog-muted md:text-lg">{intro}</p>
        </Reveal>
      ) : null}
    </div>
  );
}
