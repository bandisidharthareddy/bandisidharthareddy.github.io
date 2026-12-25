import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowUp, ArrowUpRight } from 'lucide-react';
import { PROFILE } from '../data/profile';
import { PlayingCardChrome } from './PlayingCardChrome';
import { MagneticButton } from './MagneticButton';
import { ScrambleText } from './ScrambleText';

gsap.registerPlugin(ScrollTrigger);

interface FinaleMorphStageProps {
  onBackToTop: () => void;
}

/**
 * TRUE 3D HINGED DOUBLE VAULT/SALOON PLAYING-CARD DOORS:
 * Left & Right massive A♠ doors swing outward on real 3D hinges
 * (transformOrigin left/right, rotateY: ±108deg) inside perspective: 1800px
 * while REMEMBER IT. surges forward from deep Z-space!
 */
export function FinaleMorphStage({ onBackToTop }: FinaleMorphStageProps) {
  const wrapRef = useRef<HTMLElement>(null);
  const leftDoorRef = useRef<HTMLDivElement>(null);
  const rightDoorRef = useRef<HTMLDivElement>(null);
  const seamGlowRef = useRef<HTMLDivElement>(null);
  const revealRef = useRef<HTMLDivElement>(null);
  const [istTime, setIstTime] = useState('');

  useEffect(() => {
    const fmt = () => {
      try {
        setIstTime(
          new Intl.DateTimeFormat('en-IN', {
            timeZone: 'Asia/Kolkata',
            hour: '2-digit',
            minute: '2-digit',
            second: '2-digit',
            hour12: false,
          }).format(new Date()),
        );
      } catch {
        setIstTime('--:--:--');
      }
    };
    fmt();
    const id = setInterval(fmt, 1000);
    return () => clearInterval(id);
  }, []);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia();

      // Desktop: full 3D hinged vault doors
      mm.add('(min-width: 768px)', () => {
        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: wrapRef.current,
            start: 'top top',
            end: '+=240%',
            pin: true,
            scrub: 1.3,
            anticipatePin: 1,
            invalidateOnRefresh: true,
            refreshPriority: 0,
          },
        });

        tl.fromTo(seamGlowRef.current, { opacity: 0.4, scaleX: 0.5 }, { opacity: 1, scaleX: 8, duration: 0.26 }, 0.04)
          .to(seamGlowRef.current, { opacity: 0, duration: 0.28 }, 0.36)
          .to(leftDoorRef.current, { rotateY: -112, xPercent: -106, duration: 0.66, ease: 'power3.inOut' }, 0.14)
          .to(leftDoorRef.current, { opacity: 0, duration: 0.16 }, 0.66)
          .to(rightDoorRef.current, { rotateY: 112, xPercent: 106, duration: 0.66, ease: 'power3.inOut' }, 0.14)
          .to(rightDoorRef.current, { opacity: 0, duration: 0.16 }, 0.66)
          .fromTo(revealRef.current, { scale: 0.74, z: -340, opacity: 0 }, { scale: 1, z: 0, opacity: 1, duration: 0.6, ease: 'power2.out' }, 0.24)
          .to({}, { duration: 0.12 }, 0.88);
      });

      // Mobile: snappy sliding split curtain (no awkward portrait 3D hinge clipping)
      mm.add('(max-width: 767px)', () => {
        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: wrapRef.current,
            start: 'top top',
            end: '+=130%',
            pin: true,
            scrub: 0.85,
            anticipatePin: 1,
            invalidateOnRefresh: true,
            refreshPriority: 0,
          },
        });

        tl.fromTo(seamGlowRef.current, { opacity: 0.35, scaleX: 0.5 }, { opacity: 1, scaleX: 4, duration: 0.2 }, 0.02)
          .to(seamGlowRef.current, { opacity: 0, duration: 0.22 }, 0.28)
          .to(leftDoorRef.current, { xPercent: -102, opacity: 0, duration: 0.55, ease: 'power3.inOut' }, 0.1)
          .to(rightDoorRef.current, { xPercent: 102, opacity: 0, duration: 0.55, ease: 'power3.inOut' }, 0.1)
          .fromTo(revealRef.current, { scale: 0.92, y: 24, opacity: 0 }, { scale: 1, y: 0, opacity: 1, duration: 0.45, ease: 'power2.out' }, 0.22)
          .to({}, { duration: 0.12 }, 0.86);
      });

      return () => mm.revert();
    }, wrapRef);
    return () => ctx.revert();
  }, []);

  return (
    <footer
      id="contact"
      ref={wrapRef}
      className="relative z-20 flex h-screen w-full items-center justify-center overflow-hidden bg-[#07050A] pb-16"
      style={{ perspective: '1800px', transformStyle: 'preserve-3d' }}
    >
      <div
        ref={revealRef}
        className="relative z-10 mx-auto w-full max-w-[1440px] px-5 sm:px-8 lg:px-12 will-change-transform"
      >
        <div
          className="pointer-events-none absolute inset-x-0 bottom-0 h-80 -z-10"
          style={{
            background:
              'radial-gradient(ellipse 64% 75% at 50% 80%, rgba(255,42,133,0.22), rgba(200,169,106,0.1) 44%, transparent 74%)',
          }}
        />

        <div className="mb-8 flex items-center justify-between font-mono-tech text-[11px] uppercase tracking-[0.24em]">
          <span className="text-[#C8A96A]">
            <ScrambleText text="06 // CONTACT & NEXT STEPS" />
          </span>
          <span className="text-[#DCD8D0]">HYD · {istTime} IST</span>
        </div>

        <h2
          className="cursor-default select-none font-display text-[clamp(2.9rem,14vw,12rem)] font-extrabold uppercase leading-[0.86] text-transparent transition-colors duration-500 hover:text-[#FF2A85]"
          style={{ WebkitTextStroke: '1.5px rgba(242, 239, 233, 0.9)' }}
        >
          REMEMBER IT.
        </h2>

        <div className="mt-8 flex flex-col justify-between gap-6 sm:mt-10 sm:gap-8 lg:flex-row lg:items-end">
          <div className="flex flex-wrap items-center gap-3 sm:gap-4">
            <MagneticButton>
              <a
                href={`mailto:${PROFILE.email}`}
                data-cursor="DEAL"
                className="gambit-btn-primary inline-flex max-w-full items-center gap-2 px-5 py-3.5 font-mono-tech text-[10.5px] uppercase tracking-[0.12em] sm:gap-3 sm:px-8 sm:py-4 sm:text-xs sm:tracking-[0.16em]"
              >
                <span className="truncate">{PROFILE.email}</span>
                <ArrowUpRight className="h-4 w-4 shrink-0" />
              </a>
            </MagneticButton>
            <MagneticButton>
              <button
                onClick={onBackToTop}
                className="gambit-btn-secondary inline-flex items-center gap-2 px-6 py-4 font-mono-tech text-xs uppercase tracking-[0.18em]"
              >
                <ArrowUp className="h-3.5 w-3.5" />
                <span>Back to Top</span>
              </button>
            </MagneticButton>
          </div>

          <div className="flex flex-wrap gap-5 font-mono-tech text-xs">
            <a href={PROFILE.github} target="_blank" rel="noreferrer" data-cursor="DEAL" className="nav-kinetic-link uppercase text-[#DCD8D0]">
              GitHub ↗
            </a>
            <a href={PROFILE.linkedin} target="_blank" rel="noreferrer" data-cursor="DEAL" className="nav-kinetic-link uppercase text-[#DCD8D0]">
              LinkedIn ↗
            </a>
            <a href={PROFILE.codechef} target="_blank" rel="noreferrer" data-cursor="DEAL" className="nav-kinetic-link uppercase text-[#C8A96A]">
              CodeChef 1434 (2★) ↗
            </a>
            <a href={PROFILE.leetcode} target="_blank" rel="noreferrer" data-cursor="DEAL" className="nav-kinetic-link uppercase text-[#DCD8D0]">
              LeetCode ↗
            </a>
            <a href={PROFILE.hackerrank} target="_blank" rel="noreferrer" data-cursor="DEAL" className="nav-kinetic-link uppercase text-[#DCD8D0]">
              HackerRank ↗
            </a>
          </div>
        </div>

        <div className="mt-12 flex flex-col justify-between gap-3 border-t border-[#F2EFE9]/12 pt-5 font-mono-tech text-[10px] uppercase tracking-[0.2em] text-[#9A9690] sm:flex-row">
          <span>© 2026 {PROFILE.fullName.toUpperCase()}</span>
          <span className="text-[#C8A96A]">B.TECH CSE (AI &amp; ML) · VNR VJIET · HYDERABAD</span>
        </div>
      </div>

      {/* Left 3D Hinged Playing-Card Door */}
      <div
        ref={leftDoorRef}
        className="playing-card-shell pointer-events-none absolute bottom-0 left-0 top-0 z-30 flex w-1/2 items-center justify-end !rounded-none border-r-2 !border-[#FF2A85]/60 pr-4 will-change-transform sm:pr-12"
        style={{ transformOrigin: 'left center', backfaceVisibility: 'hidden' }}
      >
        <PlayingCardChrome rank="A" suit="♠" tone="magenta" watermark={false} />
        <div className="-mt-8 font-display text-[4.5rem] font-extrabold text-[#F2EFE9]/14 sm:-mt-14 sm:text-[13rem]">
          REM
        </div>
      </div>

      {/* Right 3D Hinged Playing-Card Door */}
      <div
        ref={rightDoorRef}
        className="playing-card-shell pointer-events-none absolute bottom-0 right-0 top-0 z-30 flex w-1/2 items-center justify-start !rounded-none border-l-2 !border-[#FF2A85]/60 pl-4 will-change-transform sm:pl-12"
        style={{ transformOrigin: 'right center', backfaceVisibility: 'hidden' }}
      >
        <PlayingCardChrome rank="A" suit="♠" tone="brass" watermark={false} />
        <div className="-mt-8 font-display text-[4.5rem] font-extrabold text-[#FF2A85]/24 sm:-mt-14 sm:text-[13rem]">
          IT.
        </div>
      </div>

      <div
        ref={seamGlowRef}
        className="pointer-events-none absolute bottom-0 left-1/2 top-0 z-40 w-[3px] -translate-x-1/2 bg-[#FFF0F6] will-change-transform"
        style={{ boxShadow: '0 0 45px #FF2A85, 0 0 14px #FF2A85' }}
        aria-hidden="true"
      />
    </footer>
  );
}
