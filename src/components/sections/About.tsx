import SectionHeading from "@/components/ui/SectionHeading";
import Accent from "@/components/ui/Accent";
import Reveal from "@/components/ui/Reveal";
import Spotlight from "@/components/ui/Spotlight";
import { toolbox } from "@/data/site";

const now = [
  "Running the Java Sports storefront",
  "Authoring AI evaluation tasks",
  "Open to remote product and AI evaluation roles",
];

export default function About() {
  return (
    <section id="about" className="relative mx-auto max-w-7xl px-6 py-24 md:py-36">
      <SectionHeading
        index="04"
        label="About"
        title={
          <>
            From physics to <Accent>product.</Accent>
          </>
        }
      />

      <div className="grid gap-12 lg:grid-cols-12">
        <Reveal className="space-y-6 text-pretty text-lg leading-relaxed text-fog-muted lg:col-span-6 md:text-xl">
          <p>
            <span className="text-fog">I studied physics, fell for the web, and co-built AuraUI,</span> an open-source
            component library that thousands of developers have copied into their own sites.
          </p>
          <p>
            These days I split my time between two jobs that look different and aren&apos;t. I run a production
            storefront, where a bug costs a real order. And I write evaluation tasks for AI labs&apos; benchmarks, where a
            loophole costs the whole test.
          </p>
          <p>
            Both reward the same habit: <span className="text-fog">assume the system is wrong until you&apos;ve proved it right.</span>
          </p>

          <div className="!mt-12 rounded-2xl border border-white/[0.07] p-6">
            <p className="eyebrow mb-4 flex items-center gap-2">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" /> Now
            </p>
            <ul className="space-y-2 text-base text-fog">
              {now.map((n) => (
                <li key={n} className="flex items-center gap-3">
                  <span className="text-aura-violet">→</span> {n}
                </li>
              ))}
            </ul>
          </div>
        </Reveal>

        <div className="grid gap-4 lg:col-span-6">
          {toolbox.map((g, i) => (
            <Reveal key={g.group} delay={i * 0.08}>
              <Spotlight className="p-6 md:p-7">
                <div className="flex items-baseline justify-between">
                  <p className="text-lg font-medium tracking-tight">{g.group}</p>
                  <span className="font-mono text-xs text-fog-dim">0{i + 1}</span>
                </div>
                <ul className="mt-4 flex flex-wrap gap-2">
                  {g.items.map((t) => (
                    <li key={t} className="rounded-lg border border-white/[0.08] bg-white/[0.03] px-3 py-1.5 text-sm text-fog-muted">
                      {t}
                    </li>
                  ))}
                </ul>
              </Spotlight>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
