import { forwardRef } from 'react';
import { DECK_PACK_COVER_URL } from '../lib/defaultAssets';

interface DeckPackCoverProps {
  onDrawPack?: () => void;
  isPacked?: boolean;
  cardCount: number;
  lidRef?: React.Ref<HTMLDivElement>;
}

/**
 * Collector's Obsidian & Tarnished Brass Playing-Card Tuck Box ("Deck Cover Pack"):
 * Matches the compact ProjectCard footprint (242px–296px) so all cards and bottom
 * navigation pills fit comfortably inside an 800px desktop viewport above the dock.
 */
export const DeckPackCover = forwardRef<HTMLDivElement, DeckPackCoverProps>(
  function DeckPackCover({ onDrawPack, isPacked = false, cardCount, lidRef }, ref) {
    return (
      <div
        ref={ref}
        onClick={onDrawPack}
        role="button"
        tabIndex={0}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            onDrawPack?.();
          }
        }}
        title={isPacked ? 'Click to deal all 7 project cards out of the pack' : 'Click to shuffle pack and re-deal'}
        className="group relative shrink-0 cursor-pointer select-none will-change-transform"
        style={{
          width: 'clamp(242px, 20.5vw, 296px)',
          perspective: '1200px',
          transformStyle: 'preserve-3d',
        }}
      >
        {/* Layered 3D Cardboard Side Thickness */}
        <div
          className="pointer-events-none absolute -bottom-2 -right-2 left-2 top-2 rounded-[14px] border border-[#C8A96A]/45 bg-[#070609] shadow-[0_32px_70px_rgba(0,0,0,0.96)]"
          style={{
            backgroundImage:
              'repeating-linear-gradient(90deg, #16141a 0px, #16141a 2px, #0b0a0e 2px, #0b0a0e 4px)',
          }}
          aria-hidden="true"
        />

        {/* Hinged 3D Upper Tuck Flap Lid */}
        <div
          ref={lidRef}
          className="pointer-events-none absolute inset-x-0 -top-1 z-30 h-12 origin-top rounded-t-[14px] border-2 border-[#C8A96A]/75 bg-[#121015] shadow-[0_12px_28px_rgba(0,0,0,0.85)] will-change-transform"
          style={{ backfaceVisibility: 'hidden' }}
          aria-hidden="true"
        >
          <div className="flex h-full items-center justify-between px-4">
            <span className="font-mono-tech text-[8.5px] uppercase tracking-[0.2em] text-[#C8A96A]">
              COLLECTOR PACK · 0{cardCount}
            </span>
            <span className="h-3 w-3 rotate-45 border border-[#FF2A85]/85 bg-[#FF2A85]/22" />
          </div>
        </div>

        {/* Front Obsidian Tuck Box Cover */}
        <div className="playing-card-shell relative z-20 flex aspect-[2.5/3.42] w-full flex-col justify-between overflow-hidden !border-[#C8A96A]/80 p-4 transition-transform duration-300 group-hover:-translate-y-1">
          <div
            className="pointer-events-none absolute right-0 top-1/2 z-30 h-14 w-5 -translate-y-1/2 rounded-l-full border-y border-l border-[#C8A96A]/55 bg-[#060508]"
            aria-hidden="true"
          />

          <div className="relative z-10 flex items-center justify-between border-b border-[#C8A96A]/30 pb-2 font-mono-tech text-[8.5px] uppercase tracking-[0.2em] text-[#C8A96A]">
            <span>SELECTED WORKS</span>
            <span className="text-[#FF2A85]">A♠</span>
          </div>

          <div className="relative z-10 my-2.5 flex-1 overflow-hidden border border-[#C8A96A]/45 bg-[#09080C]">
            <img
              src={DECK_PACK_COVER_URL}
              alt="Gambit Collector Playing Card Pack Cover"
              className="h-full w-full object-cover brightness-90 contrast-115 transition-transform duration-500 group-hover:scale-105"
              draggable={false}
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#09080C] via-[#09080C]/45 to-transparent" />

            <div className="absolute inset-x-3 bottom-3 border border-[#C8A96A]/60 bg-[#0A080D]/92 p-2.5 text-center backdrop-blur-sm">
              <div className="font-mono-tech text-[8px] uppercase tracking-[0.22em] text-[#C8A96A]">
                VNR VJIET · HYD
              </div>
              <div className="mt-0.5 font-display text-xl font-extrabold uppercase leading-none text-[#F2EFE9]">
                PROJECT DECK
              </div>
              <div className="mt-1 font-mono-tech text-[8.5px] tracking-[0.16em] text-[#DCD8D0]/85">
                {cardCount} BUILDS INSIDE
              </div>
            </div>
          </div>

          <div className="relative z-10 flex items-center justify-between pt-1 font-mono-tech text-[8.5px] uppercase tracking-[0.16em]">
            <span className="text-[#9A9690]">{isPacked ? 'SCROLL OR CLICK →' : 'ALL CARDS DEALT'}</span>
            <span className="font-semibold text-[#FF2A85]">
              {isPacked ? 'DEAL DECK' : 'RE-DEAL'}
            </span>
          </div>
        </div>
      </div>
    );
  },
);
