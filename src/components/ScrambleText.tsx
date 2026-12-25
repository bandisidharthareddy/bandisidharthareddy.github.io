import { useRef, useState } from 'react';

interface ScrambleTextProps {
  text: string;
  className?: string;
}

const CHARS = 'A♠K♦Q♣J♥0123456789#*%';

/**
 * EFFECT #9 — Alphanumeric / playing-card suit cipher decode on hover.
 */
export function ScrambleText({ text, className = '' }: ScrambleTextProps) {
  const [display, setDisplay] = useState(text);
  const timerRef = useRef<number>(0);

  const runScramble = () => {
    window.clearInterval(timerRef.current);
    let iter = 0;
    timerRef.current = window.setInterval(() => {
      setDisplay(
        text
          .split('')
          .map((ch, idx) => {
            if (ch === ' ') return ' ';
            if (idx < iter) return text[idx];
            return CHARS[Math.floor(Math.random() * CHARS.length)];
          })
          .join(''),
      );
      if (iter >= text.length) {
        window.clearInterval(timerRef.current);
        setDisplay(text);
      }
      iter += 0.45;
    }, 26);
  };

  return (
    <span onMouseEnter={runScramble} className={className}>
      {display}
    </span>
  );
}
