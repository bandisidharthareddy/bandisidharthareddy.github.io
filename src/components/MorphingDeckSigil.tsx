import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

/**
 * Continuous scroll-driven MORPHING SVG playing-card sigil floating smoothly
 * through the site depth — physically transforming rotation, scale, aspect,
 * stroke color, and position across all 5 acts!
 */
export function MorphingDeckSigil() {
  const wrapRef = useRef<HTMLDivElement>(null);
  const outerRef = useRef<SVGRectElement>(null);
  const innerRef = useRef<SVGPolygonElement>(null);
  const ringRef = useRef<SVGCircleElement>(null);

  useEffect(() => {
    const wrap = wrapRef.current;
    if (!wrap) return;

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: document.body,
          start: 'top top',
          end: 'bottom bottom',
          scrub: 0.9,
        },
      });

      // Morph across the full page journey: Diamond -> Spade Card -> Wide Astrolabe -> Vertical Axis -> Radiant Ace
      tl.to(wrap, {
        x: '-38vw',
        y: '14vh',
        rotation: 90,
        scale: 1.35,
        opacity: 0.22,
        duration: 1,
      })
        .to(wrap, {
          x: '0vw',
          y: '-6vh',
          rotation: 180,
          scale: 2.15,
          opacity: 0.14,
          duration: 1.2,
        })
        .to(wrap, {
          x: '36vw',
          y: '10vh',
          rotation: 270,
          scale: 1.2,
          opacity: 0.2,
          duration: 1.1,
        })
        .to(wrap, {
          x: '0vw',
          y: '2vh',
          rotation: 360,
          scale: 1.8,
          opacity: 0.26,
          duration: 1,
        });

      if (outerRef.current) {
        tl.to(
          outerRef.current,
          { attr: { rx: 140 }, stroke: '#FF2A85', duration: 1.5 },
          0.4,
        ).to(outerRef.current, { attr: { rx: 12 }, stroke: '#C8A96A', duration: 1.8 }, 2.2);
      }

      if (innerRef.current) {
        tl.to(
          innerRef.current,
          { rotation: 225, scale: 1.35, transformOrigin: '50% 50%', stroke: '#FF2A85', duration: 2.2 },
          0,
        ).to(innerRef.current, { rotation: 405, scale: 0.72, stroke: '#F2EFE9', duration: 2.1 }, 2.2);
      }

      if (ringRef.current) {
        tl.to(
          ringRef.current,
          { attr: { r: 165 }, strokeDashoffset: 360, stroke: '#C8A96A', duration: 4.3 },
          0,
        );
      }
    });

    return () => ctx.revert();
  }, []);

  return (
    <div
      ref={wrapRef}
      className="pointer-events-none fixed left-1/2 top-1/2 z-[2] h-[340px] w-[340px] -translate-x-1/2 -translate-y-1/2 opacity-[0.16] will-change-transform"
      aria-hidden="true"
    >
      <svg viewBox="0 0 360 360" fill="none" className="h-full w-full">
        <circle
          ref={ringRef}
          cx="180"
          cy="180"
          r="120"
          stroke="#C8A96A"
          strokeWidth="0.9"
          strokeDasharray="10 14"
        />
        <rect
          ref={outerRef}
          x="95"
          y="55"
          width="170"
          height="250"
          rx="14"
          stroke="#FF2A85"
          strokeWidth="1.2"
        />
        <polygon
          ref={innerRef}
          points="180,92 232,180 180,268 128,180"
          stroke="#C8A96A"
          strokeWidth="1.1"
        />
        <line x1="180" y1="20" x2="180" y2="340" stroke="#F2EFE9" strokeOpacity="0.18" strokeWidth="0.6" />
        <line x1="20" y1="180" x2="340" y2="180" stroke="#F2EFE9" strokeOpacity="0.18" strokeWidth="0.6" />
      </svg>
    </div>
  );
}
