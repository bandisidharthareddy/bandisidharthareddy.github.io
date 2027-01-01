import { motion } from 'framer-motion';
import { EASE_OUT, VIEWPORT_ONCE } from '../lib/motion';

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
  const Tag = as;

  return (
    <Tag className={className}>
      {lines.map((line, i) => (
        <span key={line} className="block overflow-hidden py-[0.04em]">
          <motion.span
            className="block will-change-transform"
            initial={{ y: '108%', opacity: 0.001 }}
            {...(immediate
              ? { animate: { y: '0%', opacity: 1 } }
              : {
                  whileInView: { y: '0%', opacity: 1 },
                  viewport: VIEWPORT_ONCE,
                })}
            transition={{
              duration: 0.65,
              delay: delay + i * 0.07,
              ease: EASE_OUT,
            }}
          >
            {line}
          </motion.span>
        </span>
      ))}
    </Tag>
  );
}
