import { useState } from "react";
import { Check, Copy, Download } from "lucide-react";
import Aurora from "@/components/ui/Aurora";
import Accent from "@/components/ui/Accent";
import Reveal from "@/components/ui/Reveal";
import { profile, socials } from "@/data/site";

export default function Contact() {
  const [copied, setCopied] = useState(false);

  async function copy() {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      window.location.href = `mailto:${profile.email}`;
    }
  }

  return (
    <section id="contact" className="relative overflow-hidden pb-20 pt-28 md:pb-28 md:pt-44">
      <Aurora className="opacity-80" />
      <div aria-hidden className="bg-grid absolute inset-0" />
      <div className="relative mx-auto max-w-5xl px-6 text-center">
        <Reveal>
          <p className="eyebrow mb-8">
            <span className="text-aura-violet">06</span> — Contact
          </p>
          <h2 className="text-balance text-[clamp(2.6rem,7vw,6rem)] font-medium leading-[0.95] tracking-tightest">
            Got something worth <Accent>building</Accent>, or worth <Accent>breaking</Accent>?
          </h2>
          <p className="mx-auto mt-8 max-w-xl text-pretty text-lg text-fog-muted">
            Product work, AI evaluation, or a role where I can do both. My inbox is open, and I reply fast.
          </p>
        </Reveal>

        <Reveal delay={0.1} className="mt-12 flex flex-col items-center gap-4">
          <div className="flex flex-wrap items-center justify-center gap-3">
            <a href={`mailto:${profile.email}`} className="btn-aura !px-7 !py-4 !text-base">
              {profile.email}
            </a>
            <button type="button" onClick={copy} className="btn-ghost !px-4 !py-4" aria-label="Copy email address">
              {copied ? <Check className="h-4 w-4 text-emerald-400" /> : <Copy className="h-4 w-4" />}
              <span aria-live="polite" className="text-sm">
                {copied ? "Copied" : "Copy"}
              </span>
            </button>
          </div>
          <a href={profile.resume} download="Kishor-Kunal-Resume.pdf" className="mt-2 inline-flex items-center gap-2 text-sm text-fog-muted underline decoration-white/20 underline-offset-4 transition-colors hover:text-fog">
            <Download className="h-4 w-4" /> Download my résumé (PDF)
          </a>
        </Reveal>

        <Reveal delay={0.2}>
          <ul className="mx-auto mt-16 flex flex-wrap justify-center gap-3">
            {socials.map((s) => (
              <li key={s.label}>
                <a
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center gap-3 rounded-full border border-white/10 bg-white/[0.02] px-5 py-3 text-sm transition-all hover:-translate-y-0.5 hover:border-white/25"
                >
                  <span className="text-fog">{s.label}</span>
                  <span className="font-mono text-xs text-fog-dim transition-colors group-hover:text-fog-muted">{s.handle}</span>
                </a>
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}
