import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { FiGithub } from "react-icons/fi";
import SectionHeading from "@/components/ui/SectionHeading";
import Accent from "@/components/ui/Accent";
import Reveal from "@/components/ui/Reveal";
import Spotlight from "@/components/ui/Spotlight";
import BrowserFrame from "@/components/ui/BrowserFrame";
import StudyBubbleArt from "./StudyBubbleArt";
import { featured, projects, type Project } from "@/data/site";
import { cn } from "@/lib/cn";

function Links({ p }: { p: Project }) {
  return (
    <div className="flex flex-wrap items-center gap-2">
      {p.url ? (
        <a
          href={p.url}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 rounded-full bg-fog px-4 py-2 text-xs font-medium text-ink transition-transform hover:-translate-y-0.5"
        >
          {p.urlLabel ?? "Live"} <ArrowUpRight className="h-3.5 w-3.5" />
        </a>
      ) : null}
      {p.repo ? (
        <a
          href={p.repo}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 rounded-full border border-white/15 px-4 py-2 text-xs font-medium text-fog transition-colors hover:border-white/35"
        >
          <FiGithub className="h-3.5 w-3.5" /> Source
        </a>
      ) : (
        <span className="rounded-full border border-dashed border-white/10 px-4 py-2 text-xs text-fog-dim">Private repo</span>
      )}
    </div>
  );
}

function Chips({ items }: { items: string[] }) {
  return (
    <ul className="flex flex-wrap gap-1.5">
      {items.map((s) => (
        <li key={s} className="chip !py-0.5 font-mono !text-[10.5px]">
          {s}
        </li>
      ))}
    </ul>
  );
}

function Featured({ p, flip }: { p: Project; flip: boolean }) {
  return (
    <Reveal>
      <Spotlight className="group p-5 md:p-8 lg:p-10" color={`${p.accent}22`}>
        <div className="relative grid items-center gap-10 lg:grid-cols-12">
          <div className={cn("lg:col-span-6", flip && "lg:order-2")}>
            <p className="eyebrow mb-6 flex flex-wrap items-center gap-x-3 gap-y-1">
              <span style={{ color: p.accent }}>{p.kind}</span>
              <span className="text-fog-dim">/</span>
              {p.year}
              <span className="text-fog-dim">/</span>
              {p.role}
            </p>
            <h3 className="text-5xl font-medium tracking-tightest md:text-6xl">{p.title}</h3>
            <p className="mt-5 text-pretty text-lg leading-relaxed text-fog">{p.tagline}</p>
            {p.points ? (
              <ul className="mt-6 space-y-3">
                {p.points.map((pt) => (
                  <li key={pt} className="flex gap-3 text-[15px] leading-relaxed text-fog-muted">
                    <span className="mt-[9px] h-1 w-1 shrink-0 rounded-full" style={{ background: p.accent }} />
                    {pt}
                  </li>
                ))}
              </ul>
            ) : null}
            <div className="mt-7 space-y-6">
              <Chips items={p.stack} />
              <Links p={p} />
            </div>
          </div>

          <div className={cn("relative mx-auto w-full max-w-xl lg:col-span-6", flip && "lg:order-1")}>
            {p.slug === "auraui" ? (
              <div className="absolute -top-8 right-0 hidden w-[58%] rotate-[5deg] opacity-60 transition-all duration-700 group-hover:-top-12 group-hover:rotate-[7deg] group-hover:opacity-100 md:block">
                <BrowserFrame src="/work/templates.jpg" alt="AuraUI templates page" url="auraui.com/templates" sizes="30vw" />
              </div>
            ) : null}
            <div className={cn("relative transition-transform duration-700 ease-[cubic-bezier(.22,1,.36,1)] group-hover:-translate-y-1", p.slug === "auraui" && "md:mt-10 md:w-[86%]")}>
              <BrowserFrame src={p.image} alt={`${p.title} homepage`} url={p.urlLabel} />
            </div>
          </div>
        </div>
      </Spotlight>
    </Reveal>
  );
}

function Card({ p, className, delay }: { p: Project; className?: string; delay: number }) {
  return (
    <Reveal delay={delay} className={className}>
      <Spotlight className="group flex h-full flex-col p-3" color={`${p.accent}1f`}>
        <div className="relative aspect-[16/10] overflow-hidden rounded-2xl border border-white/[0.06] bg-ink-800">
          {p.image ? (
            <Image
              src={p.image}
              alt={`${p.title} screenshot`}
              fill
              sizes="(min-width: 1024px) 40vw, 100vw"
              className="object-cover object-top transition-transform duration-[1.2s] ease-[cubic-bezier(.22,1,.36,1)] group-hover:scale-[1.04]"
            />
          ) : p.slug === "studybubble" ? (
            <StudyBubbleArt />
          ) : null}
        </div>
        <div className="flex flex-1 flex-col p-4 pt-6">
          <p className="eyebrow mb-3 flex gap-2">
            <span style={{ color: p.accent }}>{p.kind}</span>
            <span className="text-fog-dim">·</span>
            {p.year}
          </p>
          <h3 className="text-2xl font-medium tracking-tight">{p.title}</h3>
          <p className="mt-2 flex-1 text-pretty text-[15px] leading-relaxed text-fog-muted">{p.tagline}</p>
          <div className="mt-6 flex flex-wrap items-end justify-between gap-4">
            <Chips items={p.stack} />
            <Links p={p} />
          </div>
        </div>
      </Spotlight>
    </Reveal>
  );
}

export default function Work() {
  return (
    <section id="work" className="relative mx-auto max-w-7xl px-6 py-24 md:py-36">
      <SectionHeading
        index="02"
        label="Selected work"
        title={
          <>
            Things I&apos;ve <Accent>shipped</Accent>, and still run.
          </>
        }
        intro="A production storefront taking real orders, an open-source library people use every day, and the products I built because I wanted them to exist."
      />

      <div className="space-y-6">
        {featured.map((p, i) => (
          <Featured key={p.slug} p={p} flip={i % 2 === 1} />
        ))}
      </div>

      <div className="mt-6 grid gap-6 md:grid-cols-3">
        {projects.map((p, i) => (
          <Card
            key={p.slug}
            p={p}
            delay={(i % 3) * 0.08}
          />
        ))}
      </div>

    </section>
  );
}
