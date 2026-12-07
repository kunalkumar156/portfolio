import Image from "next/image";
import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

type Props = {
  src?: string;
  alt: string;
  url?: string;
  priority?: boolean;
  className?: string;
  children?: ReactNode;
  sizes?: string;
};

/** A minimal browser window around a screenshot (or custom children). */
export default function BrowserFrame({ src, alt, url, priority, className, children, sizes }: Props) {
  return (
    <div className={cn("overflow-hidden rounded-2xl border border-white/10 bg-ink-800 shadow-2xl shadow-black/50", className)}>
      <div className="flex items-center gap-2 border-b border-white/[0.06] bg-white/[0.03] px-4 py-2.5">
        <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
        <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
        <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
        {url ? (
          <span className="mx-auto truncate rounded-md bg-white/[0.04] px-3 py-0.5 font-mono text-[10px] text-fog-dim">
            {url}
          </span>
        ) : null}
      </div>
      <div className="relative aspect-[16/10] overflow-hidden">
        {src ? (
          <Image
            src={src}
            alt={alt}
            fill
            priority={priority}
            sizes={sizes ?? "(min-width: 1024px) 50vw, 100vw"}
            className="object-cover object-top transition-transform duration-[1.2s] ease-[cubic-bezier(.22,1,.36,1)] group-hover:scale-[1.03]"
          />
        ) : (
          children
        )}
      </div>
    </div>
  );
}
