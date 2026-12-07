import type { ReactNode } from "react";

/** The italic serif, gradient-filled accent word used in headlines. */
export default function Accent({ children }: { children: ReactNode }) {
  return <em className="text-aura pr-[0.06em] font-serif font-normal italic tracking-normal">{children}</em>;
}
