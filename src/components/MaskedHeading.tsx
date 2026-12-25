import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

interface MaskedHeadingProps {
  lines: string[];
  className?: string;
  as?: 'h1' | 'h2' | 'h3';
  immediate?: boolean;
  delay?: number;
}

export function MaskedHeading({
  lines,
  className = '',
  as = 'h2',
  immediate = false,
  delay = 0,
}: MaskedHeadingProps) {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const innerLines = el.querySelectorAll('.mask-line-inner');
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) {
      gsap.set(innerLines, { yPercent: 0 });
      return;
    }

    const ctx = gsap.context(() => {
      gsap.fromTo(
        innerLines,
        { yPercent: 112, rotate: 2 },
        {
          yPercent: 0,
          rotate: 0,
          duration: 1.25,
          stagger: 0.1,
          delay,
          ease: 'expo.out',
          ...(immediate
            ? {}
            : {
                scrollTrigger: {
                  trigger: el,
                  start: 'top 86%',
                  once: true,
                },
              }),
        },
      );
    }, containerRef);

    return () => ctx.revert();
  }, [immediate, delay]);

  const Tag = as;

  return (
    <div ref={containerRef}>
      <Tag className={className}>
        {lines.map((line, i) => (
          <span key={i} className="block overflow-hidden py-[0.04em]">
            <span className="mask-line-inner block will-change-transform">{line}</span>
          </span>
        ))}
      </Tag>
    </div>
  );
}
