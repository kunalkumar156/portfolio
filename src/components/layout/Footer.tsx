import { useEffect, useState } from "react";
import Image from "next/image";
import { profile, socials } from "@/data/site";

function useLocalTime(timeZone: string) {
  const [time, setTime] = useState<string | null>(null);
  useEffect(() => {
    const fmt = new Intl.DateTimeFormat("en-GB", { hour: "2-digit", minute: "2-digit", timeZone });
    const tick = () => setTime(fmt.format(new Date()));
    tick();
    const id = window.setInterval(tick, 15_000);
    return () => window.clearInterval(id);
  }, [timeZone]);
  return time;
}

export default function Footer() {
  const time = useLocalTime(profile.timezone);
  return (
    <footer className="relative border-t border-white/[0.06]">
      <div className="mx-auto flex max-w-7xl flex-col gap-10 px-6 py-12 md:flex-row md:items-center md:justify-between">
        <div className="flex items-center gap-5">
          <Image src="/logo.svg" alt="Kishor Kunal" width={110} height={40} className="h-9 w-auto opacity-80 invert" />
          <p className="font-mono text-xs leading-relaxed text-fog-dim">
            {profile.location}
            <br />
            {time ? <>Local time {time} IST</> : "IST, UTC+5:30"}
          </p>
        </div>
        <ul className="flex flex-wrap gap-x-6 gap-y-2 text-sm text-fog-muted">
          {socials.map((s) => (
            <li key={s.label}>
              <a href={s.href} target="_blank" rel="noopener noreferrer" className="transition-colors hover:text-fog">
                {s.label}
              </a>
            </li>
          ))}
        </ul>
        <p className="font-mono text-xs text-fog-dim" suppressHydrationWarning>
          © {new Date().getFullYear()} Kishor Kunal · Built with Next.js & Framer Motion
        </p>
      </div>
    </footer>
  );
}
