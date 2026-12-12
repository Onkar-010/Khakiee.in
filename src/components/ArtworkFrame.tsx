import Image from "next/image";

interface ArtworkFrameProps {
  artworkUrl: string | null;
  title: string;
  artist: string;
  catalogCode: string;
  tag?: string;
  variant?: "default" | "funk" | "spotlight";
  fit?: "cover" | "contain";
}

export function ArtworkFrame({
  artworkUrl,
  title,
  artist,
  catalogCode,
  tag,
  variant = "default",
  fit = "cover",
}: ArtworkFrameProps) {
  if (artworkUrl) {
    return (
      <div className="relative aspect-square w-full overflow-hidden border border-[#303030] bg-[#0D0D0D]">
        <Image
          src={artworkUrl}
          alt={`${title} — ${artist} artwork`}
          fill
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
          className={`transition-transform duration-500 group-hover:scale-[1.04] ${
            fit === "contain" ? "object-contain p-2" : "object-cover"
          }`}
        />
      </div>
    );
  }

  return (
    <div
      className={`relative aspect-square w-full overflow-hidden border border-[#303030] p-4 transition-colors duration-300 group-hover:border-[#C3B091]/70 ${
        variant === "funk"
          ? "bg-[#12130E]"
          : variant === "spotlight"
            ? "bg-[#141414]"
            : "bg-[#0D0D0D]"
      }`}
    >
      {/* Subtle tape grid lines */}
      <div
        aria-hidden="true"
        className="tape-lines pointer-events-none absolute inset-0"
      />

      {/* Concentric analog vinyl groove motif */}
      <svg
        aria-hidden="true"
        viewBox="0 0 240 240"
        className="pointer-events-none absolute -right-14 -bottom-14 h-56 w-56 text-[#C3B091]/15 transition-transform duration-700 group-hover:rotate-12"
      >
        <circle cx="120" cy="120" r="112" fill="none" stroke="currentColor" strokeWidth="1" />
        <circle cx="120" cy="120" r="96" fill="none" stroke="currentColor" strokeWidth="0.75" />
        <circle cx="120" cy="120" r="78" fill="none" stroke="currentColor" strokeWidth="0.75" />
        <circle cx="120" cy="120" r="58" fill="none" stroke="currentColor" strokeWidth="1" />
        <circle cx="120" cy="120" r="34" fill="none" stroke="#4B5320" strokeWidth="1.5" />
        <circle cx="120" cy="120" r="7" fill="currentColor" />
      </svg>

      {/* Corner registration crop marks */}
      <span className="absolute top-2 left-2 h-2 w-2 border-t border-l border-[#C3B091]/50" />
      <span className="absolute top-2 right-2 h-2 w-2 border-t border-r border-[#C3B091]/50" />
      <span className="absolute bottom-2 left-2 h-2 w-2 border-b border-l border-[#C3B091]/50" />
      <span className="absolute right-2 bottom-2 h-2 w-2 border-r border-b border-[#C3B091]/50" />

      <div className="relative z-10 flex h-full flex-col justify-between">
        {/* Top Stamp */}
        <div className="flex items-start justify-between gap-2">
          <span className="border border-[#303030] bg-[#171717] px-2 py-0.5 font-mono-tech text-[10px] tracking-[0.18em] text-[#C3B091]">
            {catalogCode}
          </span>
          {tag && (
            <span className="font-mono-tech text-[9px] tracking-[0.18em] text-[#929292] uppercase">
              {tag}
            </span>
          )}
        </div>

        {/* Center Test Pressing Label */}
        <div className="my-auto border-y border-[#303030]/80 py-4">
          <p className="font-mono-tech text-[9px] tracking-[0.22em] text-[#929292] uppercase">
            TEST PRESSING // ARTWORK PENDING
          </p>
          <p className="mt-1.5 line-clamp-2 font-display text-2xl leading-[0.98] text-[#F2F0EA] sm:text-3xl">
            {title}
          </p>
          <p className="mt-1.5 font-mono-tech text-[11px] tracking-[0.12em] text-[#C3B091]">
            {artist}
          </p>
        </div>

        {/* Bottom Archival Footer */}
        <div className="flex items-center justify-between font-mono-tech text-[9px] tracking-[0.16em] text-[#929292]">
          <span>खाकी // PUNE</span>
          <span>AWAITING COVER</span>
        </div>
      </div>
    </div>
  );
}
