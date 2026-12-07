/** An illustration of StudyBubble's idea: shade the step you're stuck on, get help on exactly that. */
export default function StudyBubbleArt() {
  return (
    <div
      className="absolute inset-0 bg-[#f7f7fb] [background-image:radial-gradient(#d9d9e3_1px,transparent_1px)] [background-size:18px_18px]"
      aria-hidden
    >
      <div className="absolute left-3 top-1/2 flex -translate-y-1/2 flex-col gap-2 rounded-xl border border-black/5 bg-white p-1.5 shadow-sm">
        <span className="h-5 w-5 rounded-md bg-[#5B3DF5]" />
        <span className="h-5 w-5 rounded-md bg-black/[0.06]" />
        <span className="h-5 w-5 rounded-md bg-black/[0.06]" />
        <span className="h-5 w-5 rounded-md bg-black/[0.06]" />
      </div>
      <div className="absolute left-[18%] top-[16%] font-hand text-[clamp(1.4rem,3.2vw,2.1rem)] leading-tight text-[#26244a]">
        <p>
          ∫ <span className="relative px-1">
            <span className="absolute inset-0 -skew-x-6 rounded-sm bg-[#8b5cf6]/30" />
            <span className="relative">x² · eˣ dx</span>
          </span>
        </p>
        <p className="mt-1 text-[0.8em] text-[#26244a]/60">= x²eˣ − ∫ 2x eˣ dx ?</p>
      </div>
      <div className="absolute bottom-[12%] right-[6%] max-w-[62%] rounded-2xl rounded-br-sm bg-white p-3 text-[11px] leading-snug text-[#26244a] shadow-[0_10px_30px_-10px_rgba(91,61,245,0.35)]">
        <p className="mb-1 flex items-center gap-1.5 font-semibold text-[#5B3DF5]">
          <span className="grid h-4 w-4 place-items-center rounded-full bg-gradient-to-br from-[#a78bfa] to-[#f472b6] text-[8px] text-white">
            ✦
          </span>
          Tutor
        </p>
        Right idea! Use parts again on ∫ 2x eˣ dx, with u = 2x and dv = eˣ dx.
      </div>
    </div>
  );
}
