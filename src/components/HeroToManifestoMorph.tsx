import { useEffect, useMemo, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowDownRight, Mail, RotateCw } from 'lucide-react';
import { PROFILE } from '../data/profile';
import { CARD_BACK_URL, DEFAULT_HERO_URL, DEFAULT_PORTRAIT_URL } from '../lib/defaultAssets';
import { kineticAudio } from '../lib/kineticAudio';
import { PlayingCardChrome } from './PlayingCardChrome';
import { MagneticButton } from './MagneticButton';
import { ScrambleText } from './ScrambleText';

gsap.registerPlugin(ScrollTrigger);

interface HeroToManifestoMorphProps {
  preloaderDone: boolean;
  onDealClick: () => void;
  onContactClick: () => void;
}

const DIAL_TICKS = Array.from({ length: 60 }, (_, idx) => {
  const angle = (idx / 60) * Math.PI * 2;
  const rInner = idx % 5 === 0 ? 156 : 164;
  const rOuter = 174;
  return {
    x1: (180 + Math.cos(angle) * rInner).toFixed(1),
    y1: (180 + Math.sin(angle) * rInner).toFixed(1),
    x2: (180 + Math.cos(angle) * rOuter).toFixed(1),
    y2: (180 + Math.sin(angle) * rOuter).toFixed(1),
    major: idx % 5 === 0,
  };
});

/**
 * Uncluttered Flagship Gambit Hero + 3D Pinned Manifesto Morph:
 * - Left: Bold editorial typography, concise AI/ML & Systems positioning statement,
 *   liquid-fill "View Projects" CTA + collector-notched "Contact & Profiles" ticket CTA.
 * - Right: Floating 3D Ace of Spades hand illuminated by an Elan-inspired volumetric
 *   spotlight cone & interactive cursor tilt.
 * - Scroll plunges through the 3D Ace into Act 02 Manifesto featuring a scrubbed 60-tick
 *   brass orbital dial and a clickable 180-deg flip K♠ card exposing academic coursework.
 */
export function HeroToManifestoMorph({
  preloaderDone,
  onDealClick,
  onContactClick,
}: HeroToManifestoMorphProps) {
  const wrapRef = useRef<HTMLElement>(null);
  const heroLayerRef = useRef<HTMLDivElement>(null);
  const titleLeftRef = useRef<HTMLDivElement>(null);
  const scrollCueRef = useRef<HTMLDivElement>(null);
  const spotlightRef = useRef<HTMLDivElement>(null);
  const heroHandWrapRef = useRef<HTMLDivElement>(null);
  const rearLeftRef = useRef<HTMLDivElement>(null);
  const rearRightRef = useRef<HTMLDivElement>(null);
  const centerCardRef = useRef<HTMLDivElement>(null);
  const flashRingRef = useRef<HTMLDivElement>(null);
  const manifestoLayerRef = useRef<HTMLDivElement>(null);
  const portraitCardRef = useRef<HTMLDivElement>(null);
  const dialRef = useRef<SVGSVGElement>(null);
  const wordsWrapRef = useRef<HTMLParagraphElement>(null);

  const [tilt, setTilt] = useState({ rx: 0, ry: 0, gx: 50, gy: 50 });
  const [cardFlipped, setCardFlipped] = useState(false);
  const words = useMemo(() => PROFILE.manifesto.split(' '), []);

  useEffect(() => {
    const wrap = wrapRef.current;
    if (!wrap) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const ctx = gsap.context(() => {
      // Subtle volumetric bulb flicker on load
      if (spotlightRef.current) {
        gsap.fromTo(
          spotlightRef.current,
          { opacity: 0 },
          {
            keyframes: [
              { opacity: 0.72, duration: 0.14 },
              { opacity: 0.2, duration: 0.09 },
              { opacity: 0.95, duration: 0.18 },
              { opacity: 0.52, duration: 0.11 },
              { opacity: 1, duration: 0.35 },
            ],
            delay: 0.2,
          },
        );
      }

      const mm = gsap.matchMedia();

      // Desktop: full cinematic 3D plunge & horizontal barrel-roll spread
      mm.add('(min-width: 1024px)', () => {
        const tl = gsap.timeline({
          scrollTrigger: {
            id: 'hero-morph',
            trigger: wrap,
            start: 'top top',
            end: '+=430%',
            pin: true,
            scrub: 1.45,
            anticipatePin: 1,
            invalidateOnRefresh: true,
            refreshPriority: 40,
          },
        });

        tl.to(scrollCueRef.current, { opacity: 0, y: 12, duration: 0.14, ease: 'power1.out' }, 0)
          .to(spotlightRef.current, { opacity: 0, duration: 0.24 }, 0.04)
          .to(titleLeftRef.current, { xPercent: -46, z: -240, rotateY: 24, opacity: 0, duration: 0.28, ease: 'power2.in' }, 0)
          .to(rearLeftRef.current, { x: -380, y: -140, z: -320, rotateY: -180, rotateX: 28, rotateZ: -44, opacity: 0, duration: 0.3, ease: 'power2.in' }, 0)
          .to(rearRightRef.current, { x: 380, y: 120, z: -320, rotateY: 180, rotateX: -28, rotateZ: 46, opacity: 0, duration: 0.3, ease: 'power2.in' }, 0)
          .to(heroHandWrapRef.current, { x: '-24vw', y: '0vh', duration: 0.32, ease: 'power2.inOut' }, 0.04)
          .to(centerCardRef.current, { scale: 5.2, rotateY: 360, rotateX: 8, borderColor: '#FF2A85', duration: 0.42, ease: 'power3.inOut' }, 0.16)
          .fromTo(flashRingRef.current, { scale: 0.18, opacity: 0, rotateX: 55 }, { scale: 2.8, opacity: 0.92, rotateX: 12, duration: 0.22, ease: 'power2.out' }, 0.32)
          .to(flashRingRef.current, { scale: 4.3, opacity: 0, rotateX: 0, duration: 0.24, ease: 'power2.in' }, 0.48)
          .to(heroLayerRef.current, { opacity: 0, duration: 0.16, pointerEvents: 'none' }, 0.5)
          .fromTo(manifestoLayerRef.current, { clipPath: 'polygon(50% 50%, 50% 50%, 50% 50%, 50% 50%)', opacity: 0, scale: 0.82, rotateX: 12, pointerEvents: 'none' }, { clipPath: 'polygon(0% 0%, 100% 0%, 100% 100%, 0% 100%)', opacity: 1, scale: 1, rotateX: 0, pointerEvents: 'auto', duration: 0.3, ease: 'power3.out' }, 0.42);

        if (dialRef.current) {
          tl.fromTo(dialRef.current, { rotation: 0, opacity: 0.1 }, { rotation: 210, opacity: 0.58, duration: 0.56, ease: 'none' }, 0.44);
        }
        tl.fromTo(portraitCardRef.current, { scale: 0.6, rotateY: -180, rotateZ: -12, y: 60, opacity: 0 }, { scale: 1, rotateY: 0, rotateZ: 0, y: 0, opacity: 1, duration: 0.26, ease: 'back.out(1.2)' }, 0.56);
        if (wordsWrapRef.current) {
          const wEls = wordsWrapRef.current.querySelectorAll('.morph-word');
          tl.fromTo(wEls, { opacity: 0.22 }, { opacity: 1, stagger: 0.008, duration: 0.28, ease: 'none' }, 0.64);
        }
        tl.to({}, { duration: 0.08 }, 0.94);
      });

      // Mobile / Tablet: crisp vertical card lift + centered flip reveal & shorter thumb runway
      mm.add('(max-width: 1023px)', () => {
        const tl = gsap.timeline({
          scrollTrigger: {
            id: 'hero-morph',
            trigger: wrap,
            start: 'top top',
            end: '+=240%',
            pin: true,
            scrub: 0.9,
            anticipatePin: 1,
            invalidateOnRefresh: true,
            refreshPriority: 40,
          },
        });

        tl.to(scrollCueRef.current, { opacity: 0, y: 8, duration: 0.12 }, 0)
          .to(titleLeftRef.current, { yPercent: -24, opacity: 0, duration: 0.26, ease: 'power2.in' }, 0)
          .to(rearLeftRef.current, { x: -110, y: -60, scale: 0.72, opacity: 0, duration: 0.28, ease: 'power2.in' }, 0)
          .to(rearRightRef.current, { x: 110, y: -60, scale: 0.72, opacity: 0, duration: 0.28, ease: 'power2.in' }, 0)
          .to(heroHandWrapRef.current, { y: '-18vh', duration: 0.34, ease: 'power2.inOut' }, 0.06)
          .to(centerCardRef.current, { scale: 2.35, rotateY: 180, borderColor: '#FF2A85', duration: 0.36, ease: 'power2.inOut' }, 0.16)
          .to(heroLayerRef.current, { opacity: 0, duration: 0.14, pointerEvents: 'none' }, 0.44)
          .fromTo(manifestoLayerRef.current, { clipPath: 'circle(0% at 50% 50%)', opacity: 0, y: 24, pointerEvents: 'none' }, { clipPath: 'circle(125% at 50% 50%)', opacity: 1, y: 0, pointerEvents: 'auto', duration: 0.32, ease: 'power3.out' }, 0.4);

        if (dialRef.current) {
          tl.fromTo(dialRef.current, { rotation: 0, opacity: 0.1 }, { rotation: 110, opacity: 0.48, duration: 0.45, ease: 'none' }, 0.42);
        }
        tl.fromTo(portraitCardRef.current, { scale: 0.85, y: 30, opacity: 0 }, { scale: 1, y: 0, opacity: 1, duration: 0.26, ease: 'power2.out' }, 0.52);
        if (wordsWrapRef.current) {
          const wEls = wordsWrapRef.current.querySelectorAll('.morph-word');
          tl.fromTo(wEls, { opacity: 0.26 }, { opacity: 1, stagger: 0.006, duration: 0.24, ease: 'none' }, 0.58);
        }
        tl.to({}, { duration: 0.08 }, 0.92);
      });

      return () => mm.revert();
    }, wrapRef);

    return () => ctx.revert();
  }, []);

  const handleHandMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const r = e.currentTarget.getBoundingClientRect();
    const nx = (e.clientX - r.left) / r.width;
    const ny = (e.clientY - r.top) / r.height;
    setTilt({
      rx: Math.max(-12, Math.min(12, -(ny - 0.5) * 24)),
      ry: Math.max(-12, Math.min(12, (nx - 0.5) * 24)),
      gx: nx * 100,
      gy: ny * 100,
    });
  };

  return (
    <section
      id="hero"
      ref={wrapRef}
      className="relative h-screen w-full overflow-hidden"
      style={{ perspective: '1800px', transformStyle: 'preserve-3d' }}
    >
      {/* Kinetic 3D Shockwave Ring */}
      <div
        ref={flashRingRef}
        className="pointer-events-none fixed left-1/2 top-1/2 z-[40] h-[420px] w-[420px] -translate-x-1/2 -translate-y-1/2 rounded-full border-4 border-[#FF2A85] opacity-0"
        style={{ boxShadow: '0 0 95px #FF2A85, inset 0 0 65px #FF2A85' }}
        aria-hidden="true"
      />

      {/* ===================== LAYER A: HERO ===================== */}
      <div
        ref={heroLayerRef}
        className="absolute inset-0 z-10 flex items-center"
        style={{ transformStyle: 'preserve-3d' }}
      >
        {/* Elan-Nvision Volumetric Spotlight Cone casting onto right-side 3D Ace Hand */}
        <div
          ref={spotlightRef}
          className="pointer-events-none absolute right-[4%] top-0 hidden h-full w-[46%] lg:block"
          style={{
            clipPath: 'polygon(42% 0%, 58% 0%, 96% 100%, 4% 100%)',
            background:
              'linear-gradient(180deg, rgba(255,42,133,0.16) 0%, rgba(200,169,106,0.09) 46%, rgba(255,42,133,0.03) 84%, transparent 100%)',
          }}
          aria-hidden="true"
        />

        <div className="mx-auto grid w-full max-w-[1440px] grid-cols-1 items-center gap-6 px-5 pb-16 pt-16 sm:gap-10 sm:px-10 sm:pb-12 sm:pt-0 lg:grid-cols-12 lg:px-14">
          <div ref={titleLeftRef} className="will-change-transform lg:col-span-7">
            <div className="mb-4 flex items-center gap-3 font-mono-tech text-[11px] uppercase tracking-[0.24em]">
              <span className="h-2 w-2 rotate-45 bg-[#FF2A85] shadow-[0_0_14px_#FF2A85]" />
              <span className="text-[#C8A96A]">
                <ScrambleText text={`AI/ML & SYSTEMS ENGINEER · ${PROFILE.location}`} />
              </span>
            </div>

            <h1
              className={`font-display text-[clamp(2.65rem,9.2vw,8.2rem)] font-extrabold uppercase leading-[0.86] tracking-[-0.01em] text-[#F2EFE9] drop-shadow-[0_14px_45px_rgba(0,0,0,0.92)] transition-opacity duration-700 ${
                preloaderDone ? 'opacity-100' : 'opacity-0'
              }`}
            >
              <span className="block">BANDI</span>
              <span className="block">SIDHARTHA</span>
              <span className="block text-[#FF2A85]">REDDY</span>
            </h1>

            <p className="mt-3.5 max-w-[50ch] text-sm leading-[1.6] text-[#E6E2DA]/90 sm:mt-5 sm:text-[17px] sm:leading-[1.68]">
              Engineering computer vision, explainable financial AI, and competitive robotics at VNR
              VJIET — turning noisy real-world signals into verifiable software.
            </p>

            {/* Concise verified executive metrics strip */}
            <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-2 font-mono-tech text-[11px] tracking-[0.14em] text-[#DCD8D0]/85">
              <span>
                CGPA <strong className="text-[#C8A96A]">9.20</strong>/10
              </span>
              <span className="text-[#C8A96A]/45">·</span>
              <span>
                CODECHEF <strong className="text-[#FF2A85]">1434</strong> (2★)
              </span>
              <span className="text-[#C8A96A]/45">·</span>
              <span>
                <strong className="text-[#F2EFE9]">7</strong> OPEN-SOURCE SYSTEMS
              </span>
            </div>

            {/* Two Clear Portfolio CTAs */}
            <div className="mt-5 flex flex-wrap items-center gap-3 sm:mt-8 sm:gap-4">
              <MagneticButton>
                <button
                  onClick={() => {
                    kineticAudio.playCardFlick(1.1);
                    onDealClick();
                  }}
                  className="gambit-btn-primary inline-flex items-center gap-2 px-5 py-3 font-mono-tech text-[11px] uppercase tracking-[0.16em] sm:gap-2.5 sm:px-8 sm:py-3.5 sm:text-xs sm:tracking-[0.18em]"
                >
                  <span>View Projects</span>
                  <ArrowDownRight className="h-4 w-4" />
                </button>
              </MagneticButton>
              <MagneticButton>
                <button
                  onClick={() => {
                    kineticAudio.playCardFlick(0.95);
                    onContactClick();
                  }}
                  className="gambit-btn-secondary inline-flex items-center gap-2 px-5 py-3 font-mono-tech text-[11px] uppercase tracking-[0.16em] sm:gap-2.5 sm:px-7 sm:py-3.5 sm:text-xs sm:tracking-[0.18em]"
                >
                  <Mail className="h-3.5 w-3.5" />
                  <span>Contact &amp; Profiles</span>
                </button>
              </MagneticButton>
            </div>
          </div>

          {/* 3D Floating Card Hand */}
          <div
            ref={heroHandWrapRef}
            onPointerMove={handleHandMove}
            onPointerLeave={() => setTilt({ rx: 0, ry: 0, gx: 50, gy: 50 })}
            data-cursor="DRAG"
            className="relative flex h-[265px] items-center justify-center will-change-transform sm:h-[440px] lg:col-span-5 lg:h-[460px]"
            style={{ perspective: '1600px', transformStyle: 'preserve-3d' }}
          >
            {/* Stage Floor Elliptical Contact Shadow */}
            <div
              className="pointer-events-none absolute -bottom-2 h-8 w-64 rounded-full bg-black/75 blur-xl"
              aria-hidden="true"
            />

            <div
              ref={rearLeftRef}
              className="absolute will-change-transform"
              style={{
                transform: 'translate3d(-50px, 14px, -140px) rotate(-13deg)',
                transformStyle: 'preserve-3d',
                zIndex: 1,
              }}
            >
              <div
                className="playing-card-shell h-[210px] w-[150px] overflow-hidden p-2 transition-transform duration-150 ease-out sm:h-[364px] sm:w-[258px] sm:p-3"
                style={{
                  transform: `rotateX(${(tilt.rx * 0.85).toFixed(2)}deg) rotateY(${(tilt.ry * 0.85).toFixed(2)}deg)`,
                  transformStyle: 'preserve-3d',
                }}
              >
                <div className="h-full w-full overflow-hidden rounded-lg border border-[#C8A96A]/45 bg-[#07050A]">
                  <img src={CARD_BACK_URL} alt="Gambit deck reverse filigree back" className="h-full w-full object-cover" />
                </div>
              </div>
            </div>

            <div
              ref={rearRightRef}
              className="absolute will-change-transform"
              style={{
                transform: 'translate3d(52px, 12px, -40px) rotate(12deg)',
                transformStyle: 'preserve-3d',
                zIndex: 2,
              }}
            >
              <div
                className="playing-card-shell h-[210px] w-[150px] overflow-hidden p-4 transition-transform duration-150 ease-out sm:h-[364px] sm:w-[258px] sm:p-7"
                style={{
                  transform: `rotateX(${(tilt.rx * 0.92).toFixed(2)}deg) rotateY(${(tilt.ry * 0.92).toFixed(2)}deg)`,
                  transformStyle: 'preserve-3d',
                }}
              >
                <PlayingCardChrome rank="K" suit="♠" tone="brass" watermark={false} compact />
                <div className="h-full w-full overflow-hidden border border-[#C8A96A]/40 bg-[#07050A]">
                  <img src={DEFAULT_PORTRAIT_URL} alt="King of Spades armillary card" className="h-full w-full object-cover" />
                </div>
              </div>
            </div>

            <div
              ref={centerCardRef}
              className="relative will-change-transform"
              style={{
                zIndex: 10,
                transform: 'translate3d(0px, 0px, 80px)',
                transformStyle: 'preserve-3d',
              }}
            >
              <button
                type="button"
                onClick={() => {
                  kineticAudio.playCardFlick(1.0);
                  onDealClick();
                }}
                title="Jump to Selected Projects Deck"
                className="playing-card-shell group relative block h-[240px] w-[172px] overflow-hidden px-5 py-6 text-left transition-transform duration-150 ease-out sm:h-[404px] sm:w-[288px] sm:px-9 sm:py-10"
                style={{
                  transform: `rotateX(${tilt.rx.toFixed(2)}deg) rotateY(${tilt.ry.toFixed(2)}deg)`,
                  transformStyle: 'preserve-3d',
                }}
              >
                <PlayingCardChrome rank="A" suit="♠" tone="magenta" />
                <div className="relative z-10 flex h-full flex-col border border-[#C8A96A]/50 bg-[#0A080C] p-2">
                  <div className="relative flex-1 overflow-hidden border border-[#C8A96A]/30">
                    <img src={DEFAULT_HERO_URL} alt="Ace of spades centerpiece card" className="h-full w-full object-cover" />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#07050A]/80 via-transparent to-[#07050A]/25" />
                    <div
                      className="pointer-events-none absolute inset-0 opacity-25 transition-opacity duration-300 group-hover:opacity-95"
                      style={{
                        backgroundImage:
                          'linear-gradient(115deg, transparent 28%, rgba(200,169,106,0.34) 47%, rgba(255,42,133,0.32) 53%, transparent 72%)',
                        backgroundSize: '240% 240%',
                        backgroundPosition: `${100 - tilt.gx}% ${tilt.gy}%`,
                        mixBlendMode: 'screen',
                      }}
                    />
                  </div>
                  <div className="mt-2 flex items-center justify-between px-1 font-mono-tech text-[9px] uppercase tracking-[0.14em]">
                    <span className="text-[#C8A96A]">VNR VJIET · AI &amp; ML</span>
                    <span className="text-[#FF2A85]">A♠</span>
                  </div>
                </div>
              </button>
            </div>
          </div>
        </div>

        {/* Minimal Centered Elan-Style Scroll-to-Enter Diamond Cue */}
        <div
          ref={scrollCueRef}
          className="pointer-events-none absolute bottom-16 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 sm:flex"
        >
          <span className="font-mono-tech text-[9.5px] uppercase tracking-[0.28em] text-[#C8A96A]/80">
            Scroll to Enter
          </span>
          <span className="h-2.5 w-2.5 rotate-45 border border-[#FF2A85] bg-[#FF2A85]/25" />
        </div>
      </div>

      {/* ===================== LAYER B: MANIFESTO ===================== */}
      <div
        id="about"
        ref={manifestoLayerRef}
        className="absolute inset-0 z-20 flex items-center bg-[#09070D]/96 will-change-transform"
        style={{
          opacity: 0,
          clipPath: 'polygon(50% 50%, 50% 50%, 50% 50%, 50% 50%)',
          transformStyle: 'preserve-3d',
          backgroundImage:
            'radial-gradient(ellipse 65% 58% at 24% 52%, rgba(255,42,133,0.16), transparent 64%), radial-gradient(ellipse 52% 48% at 84% 26%, rgba(200,169,106,0.12), transparent 60%)',
        }}
      >
        <div className="mx-auto grid w-full max-w-[1440px] grid-cols-1 items-center gap-6 px-5 pb-16 pt-16 sm:gap-10 sm:px-10 sm:pb-12 sm:pt-0 lg:grid-cols-12 lg:px-14">
          <div className="hidden flex-col gap-7 border-r border-[#C8A96A]/22 pr-6 font-mono-tech text-[10px] uppercase tracking-[0.22em] text-[#C8A96A] lg:col-span-2 lg:flex">
            <div>
              <div className="text-[#9A9690]">ACT</div>
              <div className="mt-1 text-base font-semibold text-[#F2EFE9]">02 ♦</div>
            </div>
            <div>
              <div className="text-[#9A9690]">CGPA</div>
              <div className="mt-1 text-xl font-bold text-[#F2EFE9]">9.20</div>
              <div className="text-[9px] text-[#FF2A85]">/ 10.00</div>
            </div>
            <div>
              <div className="text-[#9A9690]">CODECHEF</div>
              <div className="mt-1 text-xl font-bold text-[#F2EFE9]">{PROFILE.codechefRating}</div>
              <div className="text-[9px] text-[#C8A96A]">2★ DIV 3 · 197 SOLVED</div>
            </div>
            <div>
              <div className="text-[#9A9690]">ORIGIN</div>
              <div className="mt-1 text-[10px] text-[#DCD8D0]">17.38°N · 78.48°E</div>
            </div>
          </div>

          {/* K♠ Portrait Card w/ Elan Scrubbed Brass Dial & Interactive Coursework Flip */}
          <div className="relative hidden justify-center sm:flex lg:col-span-4 lg:justify-start" style={{ perspective: '1600px' }}>
            {/* Scrubbed 60-tick Astronomical / Cardistry Brass Dial behind the card */}
            <svg
              ref={dialRef}
              viewBox="0 0 360 360"
              fill="none"
              className="pointer-events-none absolute left-1/2 top-1/2 -z-10 h-[370px] w-[370px] -translate-x-1/2 -translate-y-1/2 opacity-30 will-change-transform lg:left-[145px]"
              aria-hidden="true"
            >
              <circle cx="180" cy="180" r="146" stroke="#C8A96A" strokeOpacity="0.24" strokeDasharray="4 6" />
              {DIAL_TICKS.map((t, i) => (
                <line
                  key={i}
                  x1={t.x1}
                  y1={t.y1}
                  x2={t.x2}
                  y2={t.y2}
                  stroke={t.major ? '#FF2A85' : '#C8A96A'}
                  strokeOpacity={t.major ? 0.65 : 0.3}
                  strokeWidth={t.major ? 1.4 : 0.8}
                />
              ))}
            </svg>

            <div
              ref={portraitCardRef}
              onClick={() => {
                kineticAudio.playCardFlick(1.02);
                setCardFlipped((f) => !f);
              }}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  setCardFlipped((f) => !f);
                }
              }}
              title="Click card to flip and inspect academic coursework"
              className="relative aspect-[2.5/3.52] w-[200px] cursor-pointer transition-transform duration-700 will-change-transform md:w-[230px] lg:w-[290px]"
              style={{
                transformStyle: 'preserve-3d',
                transform: cardFlipped ? 'rotateY(180deg)' : 'rotateY(0deg)',
              }}
            >
              {/* Front Face */}
              <div
                className="playing-card-shell absolute inset-0 flex flex-col overflow-hidden px-9 py-10"
                style={{ backfaceVisibility: 'hidden' }}
              >
                <PlayingCardChrome rank="K" suit="♠" tone="brass" />
                <div className="relative z-10 flex h-full flex-col border border-[#C8A96A]/45 bg-[#0A080D] p-2">
                  <div className="relative flex-1 overflow-hidden border border-[#C8A96A]/25">
                    <img src={DEFAULT_PORTRAIT_URL} alt="Monochrome card deck" className="h-full w-full object-cover" />
                  </div>
                  <div className="mt-2 flex items-center justify-between px-1 font-mono-tech text-[9px]">
                    <span className="text-[#F2EFE9]">{PROFILE.shortName}</span>
                    <span className="inline-flex items-center gap-1 text-[#FF2A85]">
                      <RotateCw className="h-2.5 w-2.5" />
                      Flip Specs
                    </span>
                  </div>
                </div>
              </div>

              {/* Back Face: Core Coursework & Credentials */}
              <div
                className="playing-card-shell absolute inset-0 flex flex-col justify-between overflow-hidden px-8 py-9"
                style={{ backfaceVisibility: 'hidden', transform: 'rotateY(180deg)' }}
              >
                <PlayingCardChrome rank="K" suit="♠" tone="magenta" compact />
                <div className="relative z-10 flex h-full flex-col justify-between border border-[#C8A96A]/40 bg-[#0A080D] p-4">
                  <div>
                    <div className="font-mono-tech text-[9px] uppercase tracking-[0.2em] text-[#FF2A85]">
                      Academic Dossier
                    </div>
                    <div className="mt-1 font-display text-xl font-bold uppercase text-[#F2EFE9]">
                      Core Coursework
                    </div>
                    <ul className="mt-3 space-y-2 border-t border-[#C8A96A]/25 pt-3 font-mono-tech text-[10.5px] text-[#DCD8D0]">
                      {PROFILE.coursework.map((course) => (
                        <li key={course} className="flex items-start gap-2">
                          <span className="mt-1 h-1.5 w-1.5 shrink-0 rotate-45 bg-[#C8A96A]" />
                          <span>{course}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="flex items-center justify-between border-t border-[#C8A96A]/25 pt-2.5 font-mono-tech text-[9px]">
                    <span className="text-[#C8A96A]">CGPA {PROFILE.cgpa}</span>
                    <span className="inline-flex items-center gap-1 text-[#FF2A85]">
                      <RotateCw className="h-2.5 w-2.5" />
                      Flip Front
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="mb-3 font-mono-tech text-[11px] uppercase tracking-[0.26em] text-[#C8A96A]">
              02 // About &amp; Philosophy
            </div>
            <h2 className="font-display text-5xl font-extrabold uppercase leading-[0.88] text-[#F2EFE9] sm:text-7xl">
              BUILT LIKE A
              <br />
              <span className="text-[#FF2A85]">STACKED DECK</span>
            </h2>
            <p className="font-accent mt-2 text-lg italic text-[#C8A96A]">
              Precision vision, explainable inference, bare-metal robotics.
            </p>
            <p
              ref={wordsWrapRef}
              className="mt-6 max-w-[58ch] font-grotesk text-lg leading-[1.58] text-[#F2EFE9] sm:text-[1.28rem]"
            >
              {words.map((w, i) => (
                <span key={`${w}-${i}`} className="morph-word mr-[0.26em] inline-block opacity-[0.22]">
                  {w}
                </span>
              ))}
            </p>
            <div className="mt-7 flex flex-wrap gap-2">
              {PROFILE.researchInterests.map((item) => (
                <span
                  key={item}
                  className="border border-[#C8A96A]/35 bg-[#120E16] px-3 py-1 font-mono-tech text-[10px] uppercase tracking-[0.12em] text-[#DCD8D0]"
                  style={{ clipPath: 'polygon(6px 0, 100% 0, calc(100% - 6px) 100%, 0 100%)' }}
                >
                  {item}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
