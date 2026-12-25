/**
 * Reusable authentic Theory11 / Bicycle playing-card anatomy pieces:
 * - Four ornate gilt filigree corner scrolls
 * - Subtle engraved suit watermark stamped onto cardstock
 * - Mirrored upright top-left & upside-down bottom-right Rank+Suit indices
 */

interface PlayingCardChromeProps {
  rank: string;
  suit: string;
  tone?: 'magenta' | 'brass' | 'bone';
  watermark?: boolean;
  compact?: boolean;
}

export function PlayingCardChrome({
  rank,
  suit,
  tone = 'magenta',
  watermark = true,
  compact = false,
}: PlayingCardChromeProps) {
  const suitColor =
    tone === 'magenta'
      ? 'text-[#FF2A85]'
      : tone === 'brass'
        ? 'text-[#C8A96A]'
        : 'text-[#F2EFE9]';

  const sizeRank = compact ? 'text-base' : 'text-[22px]';
  const sizeSuit = compact ? 'text-xs' : 'text-base';

  return (
    <>
      {/* Four Ornate Gilt Corner Filigree Brackets */}
      <svg
        className="pointer-events-none absolute inset-[7px] z-10 h-[calc(100%-14px)] w-[calc(100%-14px)] opacity-55"
        viewBox="0 0 200 280"
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        <path d="M2 24 L2 2 L24 2 M2 12 L12 2" fill="none" stroke="#C8A96A" strokeWidth="1.2" />
        <path d="M176 2 L198 2 L198 24 M188 2 L198 12" fill="none" stroke="#C8A96A" strokeWidth="1.2" />
        <path d="M198 256 L198 278 L176 278 M198 268 L188 278" fill="none" stroke="#C8A96A" strokeWidth="1.2" />
        <path d="M24 278 L2 278 L2 256 M12 278 L2 268" fill="none" stroke="#C8A96A" strokeWidth="1.2" />
      </svg>

      {/* Subtle engraved giant suit watermark inside cardstock */}
      {watermark && (
        <div
          className="pointer-events-none absolute left-1/2 top-1/2 z-0 -translate-x-1/2 -translate-y-1/2 select-none font-accent text-[8.5rem] leading-none text-[#C8A96A] opacity-[0.045]"
          aria-hidden="true"
        >
          {suit}
        </div>
      )}

      {/* Upright Top-Left Playing-Card Index */}
      <div className="pointer-events-none absolute left-3 top-2.5 z-20 flex flex-col items-center leading-[0.88] drop-shadow-[0_2px_8px_rgba(0,0,0,0.9)]">
        <span className={`font-display font-extrabold tracking-tight text-[#F2EFE9] ${sizeRank}`}>
          {rank}
        </span>
        <span className={`${sizeSuit} ${suitColor}`}>{suit}</span>
      </div>

      {/* Inverted Bottom-Right Playing-Card Index (authentic 180deg mirror) */}
      <div className="pointer-events-none absolute bottom-2.5 right-3 z-20 flex rotate-180 flex-col items-center leading-[0.88] drop-shadow-[0_2px_8px_rgba(0,0,0,0.9)]">
        <span className={`font-display font-extrabold tracking-tight text-[#F2EFE9] ${sizeRank}`}>
          {rank}
        </span>
        <span className={`${sizeSuit} ${suitColor}`}>{suit}</span>
      </div>
    </>
  );
}
