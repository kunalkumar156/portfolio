import { stack } from "@/data/site";

export default function Marquee() {
  const items = [...stack, ...stack];
  return (
    <div className="mask-fade-x relative overflow-hidden py-10" aria-label="Tools I work with">
      <ul className="flex w-max animate-marquee items-center gap-10 hover:[animation-play-state:paused]">
        {items.map((t, i) => (
          <li key={i} className="flex items-center gap-10 whitespace-nowrap text-xl font-medium tracking-tight text-fog-dim md:text-2xl" aria-hidden={i >= stack.length}>
            {t}
            <span className="text-aura-violet/70">✦</span>
          </li>
        ))}
      </ul>
    </div>
  );
}
