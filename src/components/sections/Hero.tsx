import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { ArrowDownRight, Mail } from "lucide-react";
import { useRef, type ReactNode } from "react";
import Aurora from "@/components/ui/Aurora";
import Accent from "@/components/ui/Accent";
import Counter from "@/components/ui/Counter";
import Terminal from "./Terminal";
import { profile, recentlyWith, stats } from "@/data/site";

const ease = [0.22, 1, 0.36, 1] as const;

function Line({ children, delay }: { children: ReactNode; delay: number }) {
  return (
    <span className="block overflow-hidden pb-[0.08em]">
      <motion.span
        className="block"
        initial={{ y: "105%" }}
        animate={{ y: 0 }}
        transition={{ duration: 1.1, ease, delay }}
      >
        {children}
      </motion.span>
    </span>
  );
}

function Badge() {
  const text = "PRODUCT ENGINEER ✦ AI EVALUATION ✦ ";
  return (
    <div className="relative h-28 w-28" aria-hidden>
      <svg viewBox="0 0 100 100" className="h-full w-full animate-[spin_18s_linear_infinite]">
        <defs>
          <path id="badge-circle" d="M50,50 m-38,0 a38,38 0 1,1 76,0 a38,38 0 1,1 -76,0" />
        </defs>
        <text className="fill-fog font-mono text-[8.4px]">
          <textPath href="#badge-circle" textLength="236" lengthAdjust="spacing">
            {text}
          </textPath>
        </text>
      </svg>
      <span className="absolute inset-0 m-auto grid h-11 w-11 place-items-center rounded-full bg-gradient-to-br from-aura-violet via-aura-pink to-aura-amber text-lg text-ink">
        ✦
      </span>
    </div>
  );
}

export default function Hero() {
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const termY = useTransform(scrollYProgress, [0, 1], [0, reduce ? 0 : -60]);

  return (
    <section id="top" ref={ref} className="relative overflow-hidden pt-32 md:pt-40">
      <Aurora />
      <div aria-hidden className="bg-grid absolute inset-0" />

      <div className="relative mx-auto grid max-w-7xl gap-12 px-6 lg:grid-cols-12 lg:gap-6">
        {/* Copy */}
        <div className="relative z-10 lg:col-span-7">
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease, delay: 0.1 }}
            className="mb-8 flex flex-wrap items-center gap-3"
          >
            <span className="chip !text-fog">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400/70" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
              </span>
              Open to remote roles
            </span>
            <span className="eyebrow">{profile.name} — {profile.location}</span>
          </motion.div>

          <h1 className="text-[clamp(3.1rem,7.4vw,6.9rem)] font-medium leading-[0.9] tracking-tightest">
            <Line delay={0.25}>Interfaces</Line>
            <Line delay={0.35}>
              people <Accent>love.</Accent>
            </Line>
            <Line delay={0.45}>
              <span className="text-fog-muted/90">Benchmarks</span>
            </Line>
            <Line delay={0.55}>
              <span className="text-fog-muted/90">AI</span> <Accent>fails.</Accent>
            </Line>
          </h1>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, ease, delay: 0.8 }}
            className="mt-8 max-w-xl text-pretty text-base leading-relaxed text-fog-muted md:text-lg"
          >
            I&apos;m Kishor, a product engineer and AI evaluation engineer. {profile.summary}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, ease, delay: 0.95 }}
            className="mt-10 flex flex-wrap items-center gap-3"
          >
            <a href="#evals" className="btn-aura">
              See my work <ArrowDownRight className="h-4 w-4" />
            </a>
            <a href={`mailto:${profile.email}`} className="btn-ghost">
              <Mail className="h-4 w-4" /> {profile.email}
            </a>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 1.2 }}
            className="mt-14 flex flex-wrap items-center gap-x-5 gap-y-2"
          >
            <span className="eyebrow !text-fog-dim">Recent work with</span>
            {recentlyWith.map((name) => (
              <span key={name} className="text-sm font-medium text-fog-muted">
                {name}
              </span>
            ))}
          </motion.div>
        </div>

        {/* Terminal composition */}
        <div className="relative flex items-center lg:col-span-5">
          <div
            aria-hidden
            className="absolute left-1/2 top-1/2 h-[120%] w-[120%] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgba(167,139,250,0.35),rgba(244,114,182,0.15)_45%,transparent_70%)] blur-2xl"
          />
          <motion.div
            style={{ y: termY }}
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.1, ease, delay: 0.6 }}
            className="relative z-10 mx-auto w-full max-w-[460px]"
          >
            <div className="absolute -right-6 -top-14 z-20 hidden sm:block">
              <Badge />
            </div>
            <Terminal className="text-[12.5px]" />
          </motion.div>
        </div>
      </div>

      {/* Stats */}
      <div className="relative mx-auto mt-20 max-w-7xl px-6 md:mt-24">
        <dl className="grid grid-cols-2 border-y border-white/[0.07] md:grid-cols-4">
          {stats.map((s, i) => (
            <div
              key={s.label}
              className={`px-2 py-8 md:px-6 md:py-10 ${i % 2 === 1 ? "border-l border-white/[0.07]" : ""} ${i >= 2 ? "border-t border-white/[0.07] md:border-t-0" : ""} ${i === 2 ? "md:border-l" : ""}`}
            >
              <dt className="sr-only">{s.label}</dt>
              <dd>
                <Counter
                  value={s.value}
                  decimals={s.decimals}
                  suffix={s.suffix}
                  className="block text-4xl font-medium tracking-tight text-fog md:text-6xl"
                />
                <span className="mt-2 block text-sm text-fog-muted">{s.label}</span>
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
