import { CARD_BACK_URL, DEFAULT_BACKDROP_URL } from '../lib/defaultAssets';

/**
 * Calm, tactile obsidian slate and crushed velvet backdrop.
 * Zero decorative lightning bolts, neon streaks, or floating ghost geometry.
 */
export function AmbientWorld() {
  return (
    <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden bg-[#09090b]" aria-hidden="true">
      <img
        src={DEFAULT_BACKDROP_URL}
        alt=""
        className="h-full w-full object-cover opacity-[0.32]"
      />
      <img
        src={CARD_BACK_URL}
        alt=""
        className="absolute inset-0 h-full w-full object-cover opacity-[0.03] mix-blend-screen"
      />
      <div
        className="absolute inset-0"
        style={{
          background:
            'linear-gradient(180deg, rgba(9,9,11,0.72) 0%, rgba(9,9,11,0.58) 50%, rgba(9,9,11,0.88) 100%)',
        }}
      />
    </div>
  );
}
