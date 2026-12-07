import SectionHeading from "@/components/ui/SectionHeading";
import Accent from "@/components/ui/Accent";
import Reveal from "@/components/ui/Reveal";
import { credentials, experience } from "@/data/site";

export default function Experience() {
  return (
    <section id="experience" className="relative mx-auto max-w-7xl px-6 py-24 md:py-36">
      <SectionHeading
        index="03"
        label="Experience"
        title={
          <>
            Where I&apos;ve been <Accent>doing it.</Accent>
          </>
        }
      />

      <ol className="border-t border-white/[0.07]">
        {experience.map((r, i) => (
          <Reveal key={r.company} delay={i * 0.04}>
            <li className="group relative grid gap-4 border-b border-white/[0.07] py-10 transition-colors duration-500 hover:bg-white/[0.015] md:grid-cols-12 md:gap-8 md:px-4">
              <span
                aria-hidden
                className="absolute left-0 top-0 h-full w-px origin-top scale-y-0 bg-gradient-to-b from-aura-violet via-aura-pink to-aura-amber transition-transform duration-700 group-hover:scale-y-100"
              />
              <div className="md:col-span-3">
                <p className="font-mono text-sm text-fog">{r.period}</p>
                <p className="mt-1 text-sm text-fog-dim">{r.place}</p>
              </div>
              <div className="md:col-span-9">
                <h3 className="text-3xl font-medium tracking-tight md:text-4xl">{r.company}</h3>
                <p className="mt-1 text-fog-muted">{r.title}</p>
                <ul className="mt-5 max-w-3xl space-y-2.5">
                  {r.points.map((p) => (
                    <li key={p} className="flex gap-3 text-[15px] leading-relaxed text-fog-muted">
                      <span className="mt-[10px] h-px w-3 shrink-0 bg-fog-dim" />
                      {p}
                    </li>
                  ))}
                </ul>
                <ul className="mt-5 flex flex-wrap gap-1.5">
                  {r.tags.map((t) => (
                    <li key={t} className="chip !py-0.5 font-mono !text-[10.5px]">
                      {t}
                    </li>
                  ))}
                </ul>
              </div>
            </li>
          </Reveal>
        ))}
      </ol>

      <div className="mt-14 grid gap-4 md:grid-cols-3">
        {credentials.map((c, i) => (
          <Reveal key={c.title} delay={i * 0.06}>
            <div className="panel h-full p-6">
              <p className="eyebrow mb-4">{i < 2 ? "Certification" : "Education"}</p>
              <h4 className="text-xl font-medium tracking-tight">{c.title}</h4>
              <p className="mt-1 text-sm text-fog-muted">
                {c.issuer} · {c.date}
              </p>
              <p className="mt-3 font-mono text-xs text-fog-dim">{c.note}</p>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
