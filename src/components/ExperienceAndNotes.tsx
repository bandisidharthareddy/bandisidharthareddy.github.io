import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowUpRight, Minus, Plus } from 'lucide-react';
import { DISPATCHES, EXPERIENCES, PROFILE, SKILLS_MATRIX, VERIFIED_PROFILES } from '../data/profile';
import { MaskedHeading } from './MaskedHeading';
import { ScrambleText } from './ScrambleText';
import { PlayingCardChrome } from './PlayingCardChrome';

gsap.registerPlugin(ScrollTrigger);

const EXP_SUITS: Array<{ rank: string; suit: string; tone: 'magenta' | 'brass' | 'bone' }> = [
  { rank: 'A', suit: '♦', tone: 'magenta' },
  { rank: 'K', suit: '♣', tone: 'brass' },
  { rank: 'Q', suit: '♥', tone: 'bone' },
];

/**
 * Field Record, Live Verified Profiles & Technical Writing:
 * - Clean aligned Experience Playing-Card Plates (smooth subtle depth deal, zero janky skew/radius squish).
 * - Opposing parallax Technical Stack Marquee rails.
 * - Verified Profiles Strip with real CodeChef (1434 · 2★ Div 3), GitHub, LeetCode, HackerRank & LinkedIn metrics.
 * - Redesigned Editorial LinkedIn Dispatches layout with structured takeaways & topic tags.
 */
export function ExperienceAndNotes() {
  const [openIdx, setOpenIdx] = useState<string>('01');
  const sectionRef = useRef<HTMLElement>(null);
  const railARef = useRef<HTMLDivElement>(null);
  const railBRef = useRef<HTMLDivElement>(null);
  const cardRefs = useRef<(HTMLElement | null)[]>([]);
  const profileRefs = useRef<(HTMLAnchorElement | null)[]>([]);
  const dispatchRefs = useRef<(HTMLAnchorElement | null)[]>([]);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const ctx = gsap.context(() => {
      cardRefs.current.forEach((el, i) => {
        if (!el) return;
        gsap.fromTo(
          el,
          {
            y: 72,
            opacity: 0.16,
            rotateX: 16,
            rotateZ: i % 2 === 0 ? -3.5 : 3.5,
            scale: 0.91,
          },
          {
            y: 0,
            opacity: 1,
            rotateX: 0,
            rotateZ: 0,
            scale: 1,
            ease: 'power2.out',
            scrollTrigger: {
              trigger: el,
              start: 'top 95%',
              end: 'top 38%',
              scrub: 1.2,
              invalidateOnRefresh: true,
              refreshPriority: 10,
            },
          },
        );
      });

      profileRefs.current.forEach((el) => {
        if (!el) return;
        gsap.fromTo(
          el,
          { y: 54, opacity: 0.15, rotateY: -14, scale: 0.94 },
          {
            y: 0,
            opacity: 1,
            rotateY: 0,
            scale: 1,
            ease: 'power2.out',
            scrollTrigger: {
              trigger: el,
              start: 'top 95%',
              end: 'top 46%',
              scrub: 1.15,
              invalidateOnRefresh: true,
              refreshPriority: 8,
            },
          },
        );
      });

      dispatchRefs.current.forEach((el, i) => {
        if (!el) return;
        gsap.fromTo(
          el,
          { y: 70, opacity: 0.16, rotation: i === 0 ? -5.5 : 5.5, scale: 0.92 },
          {
            y: 0,
            opacity: 1,
            rotation: 0,
            scale: 1,
            ease: 'power2.out',
            scrollTrigger: {
              trigger: el,
              start: 'top 95%',
              end: 'top 40%',
              scrub: 1.2,
              invalidateOnRefresh: true,
              refreshPriority: 6,
            },
          },
        );
      });

      if (railARef.current) {
        gsap.fromTo(
          railARef.current,
          { xPercent: -16 },
          {
            xPercent: 16,
            ease: 'none',
            scrollTrigger: { trigger: railARef.current, start: 'top bottom', end: 'bottom top', scrub: 1.1 },
          },
        );
      }
      if (railBRef.current) {
        gsap.fromTo(
          railBRef.current,
          { xPercent: 16 },
          {
            xPercent: -16,
            ease: 'none',
            scrollTrigger: { trigger: railBRef.current, start: 'top bottom', end: 'bottom top', scrub: 1.1 },
          },
        );
      }
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const rowA = [...SKILLS_MATRIX[0].items, ...SKILLS_MATRIX[1].items];
  const rowB = [...SKILLS_MATRIX[2].items, ...SKILLS_MATRIX[3].items];

  return (
    <section
      id="experience"
      ref={sectionRef}
      className="relative overflow-hidden py-24 pb-32 sm:py-32 sm:pb-36"
      style={{ perspective: '1400px' }}
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <div className="mb-10 flex items-center justify-between border-b border-[#C8A96A]/22 pb-4 font-mono-tech text-[11px] uppercase tracking-[0.24em]">
          <span className="text-[#C8A96A]">
            <ScrambleText text="05 // EXPERIENCE & ARSENAL" />
          </span>
          <span className="text-[#9A9690]">CLICK ANY ROLE TO EXPAND DETAILS</span>
        </div>

        <MaskedHeading
          lines={['FIELD RECORD &', 'LIVE ARSENAL']}
          className="font-display text-5xl font-extrabold uppercase leading-[0.88] tracking-[0.01em] text-[#F2EFE9] sm:text-7xl"
        />

        {/* Clean Aligned Experience Playing-Card Plates */}
        <div className="mt-12 space-y-5">
          {EXPERIENCES.map((exp, i) => {
            const isOpen = openIdx === exp.index;
            const meta = EXP_SUITS[i % EXP_SUITS.length];
            return (
              <article
                key={exp.index}
                ref={(el) => {
                  cardRefs.current[i] = el;
                }}
                onClick={() => setOpenIdx(isOpen ? '' : exp.index)}
                data-cursor="INSPECT"
                role="button"
                tabIndex={0}
                onKeyDown={(e) => e.key === 'Enter' && setOpenIdx(isOpen ? '' : exp.index)}
                className={`playing-card-shell hairline-reactive group relative overflow-hidden px-5 py-6 will-change-transform sm:px-14 sm:py-7 ${
                  isOpen ? '!border-[#FF2A85]' : ''
                }`}
                style={{ transformStyle: 'preserve-3d' }}
              >
                <PlayingCardChrome rank={meta.rank} suit={meta.suit} tone={meta.tone} compact />

                <div className="relative z-10 border-x border-[#C8A96A]/28 px-4 sm:px-6">
                  <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
                    <div>
                      <div className="font-mono-tech text-[10px] uppercase tracking-[0.22em] text-[#C8A96A]">
                        {exp.index} · {exp.period} · {exp.location}
                      </div>
                      <h3 className="mt-1.5 font-display text-3xl font-extrabold uppercase tracking-wide text-[#F2EFE9] sm:text-4xl">
                        {exp.org}
                      </h3>
                      <div className="font-accent mt-0.5 text-lg italic text-[#FF2A85]">{exp.role}</div>
                    </div>
                    <span className="flex shrink-0 items-center gap-1.5 border border-[#C8A96A]/45 px-3 py-1.5 font-mono-tech text-[10px] uppercase tracking-[0.14em] text-[#C8A96A] transition-colors group-hover:border-[#FF2A85] group-hover:text-[#FF2A85]">
                      <span>{isOpen ? 'Collapse' : 'Expand'}</span>
                      {isOpen ? <Minus className="h-3.5 w-3.5" /> : <Plus className="h-3.5 w-3.5" />}
                    </span>
                  </div>

                  {isOpen && (
                    <ul className="mt-6 grid gap-3 border-t border-[#C8A96A]/22 pt-5 md:grid-cols-2">
                      {exp.highlights.map((h, idx) => (
                        <li key={idx} className="flex gap-3 text-[15px] leading-relaxed text-[#E2DDD4]">
                          <span className="mt-2.5 h-1.5 w-1.5 shrink-0 rotate-45 bg-[#FF2A85]" />
                          <span>{h}</span>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              </article>
            );
          })}
        </div>
      </div>

      {/* Opposing Scroll-Parallax Technical Arsenal Rails */}
      <div className="my-20 space-y-3 overflow-hidden border-y border-[#C8A96A]/18 bg-[#0A080D]/60 py-7 backdrop-blur-sm select-none">
        <div ref={railARef} className="flex w-max items-center gap-7 whitespace-nowrap will-change-transform">
          {[...rowA, ...rowA].map((s, idx) => (
            <span key={`ra-${s}-${idx}`} className="inline-flex items-center gap-7">
              <span className="font-display text-3xl font-extrabold uppercase tracking-wide text-[#F2EFE9] sm:text-5xl">
                {s}
              </span>
              <span className="text-[#FF2A85]">♦</span>
            </span>
          ))}
        </div>
        <div ref={railBRef} className="flex w-max items-center gap-7 whitespace-nowrap will-change-transform">
          {[...rowB, ...rowB].map((s, idx) => (
            <span key={`rb-${s}-${idx}`} className="inline-flex items-center gap-7">
              <span
                className="font-display text-3xl font-extrabold uppercase tracking-wide text-transparent sm:text-5xl"
                style={{ WebkitTextStroke: '1px rgba(200, 169, 106, 0.85)' }}
              >
                {s}
              </span>
              <span className="text-[#C8A96A]">♠</span>
            </span>
          ))}
        </div>
      </div>

      {/* Verified Live Profiles & Arena Metrics */}
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <div className="mb-6 flex flex-wrap items-center justify-between gap-2 border-b border-[#C8A96A]/20 pb-3 font-mono-tech text-[11px] uppercase tracking-[0.22em]">
          <span className="text-[#C8A96A]">Verified Live Profiles &amp; Competitive Telemetry</span>
          <span className="text-[#9A9690]">CODECHEF GLOBAL RANK {PROFILE.codechefGlobalRank}</span>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-5">
          {VERIFIED_PROFILES.map((item, idx) => (
            <a
              key={item.id}
              ref={(el) => {
                profileRefs.current[idx] = el;
              }}
              href={item.url}
              target="_blank"
              rel="noreferrer"
              data-cursor="DEAL"
              className="playing-card-shell hairline-reactive group relative flex flex-col justify-between overflow-hidden p-5 transition-all duration-200 hover:-translate-y-1 hover:!border-[#FF2A85]"
            >
              <div className="flex items-start justify-between">
                <div className="font-mono-tech text-xs font-bold leading-none">
                  <span className="text-[#F2EFE9]">{item.rank}</span>
                  <span className={item.tone === 'magenta' ? 'ml-0.5 text-[#FF2A85]' : 'ml-0.5 text-[#C8A96A]'}>
                    {item.suit}
                  </span>
                </div>
                <ArrowUpRight className="h-4 w-4 text-[#C8A96A] transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-[#FF2A85]" />
              </div>

              <div className="my-5">
                <div className="font-mono-tech text-[10px] uppercase tracking-[0.18em] text-[#C8A96A]">
                  {item.platform}
                </div>
                <div className="mt-1 font-display text-2xl font-extrabold uppercase leading-tight text-[#F2EFE9] group-hover:text-[#FF2A85]">
                  {item.headlineStat}
                </div>
                <div className="mt-1 text-xs text-[#DCD8D0]/80">{item.subStat}</div>
              </div>

              <div className="truncate border-t border-[#C8A96A]/22 pt-2.5 font-mono-tech text-[9.5px] tracking-[0.12em] text-[#9A9690] group-hover:text-[#F2EFE9]">
                {item.handle}
              </div>
            </a>
          ))}
        </div>

        {/* LinkedIn Editorial Writing Section (Redesigned Structured Dispatches) */}
        <div className="mt-16">
          <div className="mb-6 flex flex-wrap items-center justify-between gap-2 border-b border-[#C8A96A]/20 pb-3 font-mono-tech text-[11px] uppercase tracking-[0.22em]">
            <span className="text-[#C8A96A]">LinkedIn · Featured Technical Writing</span>
            <a
              href={PROFILE.linkedin}
              target="_blank"
              rel="noreferrer"
              data-cursor="DEAL"
              className="nav-kinetic-link text-[#DCD8D0]"
            >
              View LinkedIn Profile ↗
            </a>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            {DISPATCHES.map((post, i) => (
              <a
                key={post.index}
                ref={(el) => {
                  dispatchRefs.current[i] = el;
                }}
                href={post.url}
                target="_blank"
                rel="noreferrer"
                data-cursor="INSPECT"
                className="playing-card-shell hairline-reactive group relative flex flex-col justify-between overflow-hidden p-7 transition-all duration-200 hover:-translate-y-1 hover:!border-[#FF2A85] sm:p-8"
              >
                <div>
                  <div className="flex items-center justify-between gap-3 font-mono-tech text-[10px] uppercase tracking-[0.18em]">
                    <span className="text-[#FF2A85]">
                      {post.index} · {post.styleTag}
                    </span>
                    <span className="text-[#C8A96A]">{post.date}</span>
                  </div>

                  <h3 className="mt-4 font-display text-2xl font-extrabold uppercase leading-[1.02] text-[#F2EFE9] transition-colors group-hover:text-[#C8A96A] sm:text-3xl">
                    {post.title}
                  </h3>

                  <p className="mt-3 text-[14px] leading-relaxed text-[#DCD8D0]/85">
                    {post.excerpt}
                  </p>
                </div>

                <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-[#C8A96A]/22 pt-4">
                  <div className="flex flex-wrap gap-1.5">
                    {post.tags.map((tag) => (
                      <span
                        key={tag}
                        className="border border-[#C8A96A]/30 bg-[#0A080D] px-2.5 py-0.5 font-mono-tech text-[9.5px] uppercase tracking-[0.12em] text-[#DCD8D0]"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                  <span className="inline-flex items-center gap-1.5 font-mono-tech text-[10px] uppercase tracking-[0.16em] text-[#FF2A85]">
                    Read on LinkedIn
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </span>
                </div>
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
