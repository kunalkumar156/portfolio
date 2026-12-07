import SectionHeading from "@/components/ui/SectionHeading";
import Accent from "@/components/ui/Accent";
import Reveal from "@/components/ui/Reveal";
import Spotlight from "@/components/ui/Spotlight";
import { evals } from "@/data/site";

export default function Evals() {
  return (
    <section id="evals" className="relative overflow-hidden py-24 md:py-36">
      <div aria-hidden className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-aura-violet/40 to-transparent" />
      <div
        aria-hidden
        className="absolute left-1/2 top-0 h-[600px] w-[900px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(closest-side,rgba(124,92,255,0.18),transparent)]"
      />
      <div className="relative mx-auto max-w-7xl px-6">
        <SectionHeading
          index="01"
          label="AI evaluation"
          title={
            <>
              I write the tasks <Accent>frontier models</Accent> fail.
            </>
          }
          intro="Since mid-2026 I've authored benchmark tasks for Turing and Handshake AI: the tests used to measure, and improve, the strongest AI coding agents. A good task is hard for a real reason, impossible to game, and provably solvable."
        />

        <div className="grid gap-6 lg:grid-cols-12">
          <Reveal className="lg:col-span-7">
            <Spotlight className="h-full p-6 md:p-10">
              <p className="eyebrow mb-8">How I build a task</p>
              <ol className="relative space-y-9">
                <span aria-hidden className="absolute bottom-3 left-[17px] top-3 w-px bg-gradient-to-b from-aura-violet/50 via-aura-pink/30 to-transparent" />
                {evals.steps.map((s, i) => (
                  <li key={s.title} className="relative flex gap-6">
                    <span className="relative z-10 grid h-9 w-9 shrink-0 place-items-center rounded-full border border-white/15 bg-ink-900 font-mono text-xs text-fog">
                      0{i + 1}
                    </span>
                    <div>
                      <h3 className="text-xl font-medium tracking-tight md:text-2xl">{s.title}</h3>
                      <p className="mt-2 max-w-lg text-pretty leading-relaxed text-fog-muted">{s.body}</p>
                    </div>
                  </li>
                ))}
              </ol>
            </Spotlight>
          </Reveal>

          <div className="grid gap-6 lg:col-span-5">
            <div className="grid grid-cols-2 gap-6">
              {evals.numbers.map((n, i) => (
                <Reveal key={n.label} delay={i * 0.07}>
                  <Spotlight className="h-full p-6">
                    <p className={`text-4xl font-medium tracking-tight md:text-5xl ${i === 2 ? "text-aura" : "text-fog"}`}>
                      {n.value}
                    </p>
                    <p className="mt-3 text-sm leading-snug text-fog-muted">{n.label}</p>
                  </Spotlight>
                </Reveal>
              ))}
            </div>
            <Reveal delay={0.15}>
              <Spotlight className="p-6">
                <p className="eyebrow mb-5">Domains</p>
                <ul className="flex flex-wrap gap-2">
                  {evals.domains.map((d) => (
                    <li key={d} className="chip !text-fog">
                      {d}
                    </li>
                  ))}
                </ul>
              </Spotlight>
            </Reveal>
          </div>
        </div>

        <Reveal className="mx-auto mt-20 max-w-4xl text-center md:mt-28">
          <p className="text-balance font-serif text-3xl italic leading-snug text-fog md:text-5xl">
            “If a model can pass it by pattern-matching, it isn&apos;t a test. It&apos;s a hint.”
          </p>
        </Reveal>
      </div>
    </section>
  );
}
