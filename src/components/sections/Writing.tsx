import { useState, type PointerEvent } from "react";
import Image from "next/image";
import { AnimatePresence, motion, useMotionValue, useSpring } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import SectionHeading from "@/components/ui/SectionHeading";
import Accent from "@/components/ui/Accent";
import Reveal from "@/components/ui/Reveal";
import { posts, socials } from "@/data/site";

export default function Writing() {
  const [hovered, setHovered] = useState<string | null>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const sx = useSpring(x, { stiffness: 300, damping: 30 });
  const sy = useSpring(y, { stiffness: 300, damping: 30 });
  const image = posts.find((p) => p.href === hovered)?.image;
  const hashnode = socials.find((s) => s.label === "Hashnode")?.href;

  function onMove(e: PointerEvent<HTMLUListElement>) {
    const r = e.currentTarget.getBoundingClientRect();
    x.set(e.clientX - r.left);
    y.set(e.clientY - r.top);
  }

  return (
    <section id="writing" className="relative mx-auto max-w-7xl px-6 py-24 md:py-36">
      <SectionHeading
        index="05"
        label="Writing"
        title={
          <>
            Notes, <Accent>out loud.</Accent>
          </>
        }
        intro={
          <>
            I write on Hashnode about frontend, fundamentals and whatever I can&apos;t stop thinking about.{" "}
            <a href={hashnode} target="_blank" rel="noopener noreferrer" className="text-fog underline decoration-white/20 underline-offset-4 hover:decoration-aura-pink">
              Read the blog
            </a>
          </>
        }
      />

      <Reveal>
        <ul className="relative border-t border-white/[0.07]" onPointerMove={onMove} onPointerLeave={() => setHovered(null)}>
          <motion.div aria-hidden style={{ x: sx, y: sy }} className="pointer-events-none absolute left-0 top-0 z-20 hidden md:block">
            <AnimatePresence>
              {image ? (
                <motion.div
                  key={image}
                  initial={{ opacity: 0, scale: 0.85, rotate: -4 }}
                  animate={{ opacity: 1, scale: 1, rotate: -2 }}
                  exit={{ opacity: 0, scale: 0.85, rotate: 0 }}
                  transition={{ duration: 0.25 }}
                  className="absolute left-8 -top-20 h-40 w-64 overflow-hidden rounded-xl border border-white/10 shadow-2xl"
                >
                  <Image src={image} alt="" fill sizes="256px" className="object-cover" />
                </motion.div>
              ) : null}
            </AnimatePresence>
          </motion.div>

          {posts.map((p) => (
            <li key={p.href}>
              <a
                href={p.href}
                target="_blank"
                rel="noopener noreferrer"
                onPointerEnter={() => setHovered(p.href)}
                className="group flex items-center justify-between gap-6 border-b border-white/[0.07] py-6 md:py-8"
              >
                <span className="text-xl font-medium tracking-tight text-fog-muted transition-all duration-500 group-hover:translate-x-2 group-hover:text-fog md:text-3xl">
                  {p.title}
                </span>
                <span className="flex shrink-0 items-center gap-4">
                  <span className="hidden font-mono text-xs text-fog-dim sm:inline">{p.date}</span>
                  <span className="grid h-10 w-10 place-items-center rounded-full border border-white/10 transition-all duration-500 group-hover:rotate-45 group-hover:border-transparent group-hover:bg-fog group-hover:text-ink">
                    <ArrowUpRight className="h-4 w-4" />
                  </span>
                </span>
              </a>
            </li>
          ))}
        </ul>
      </Reveal>
    </section>
  );
}
