import type { ReactNode } from 'react';
import { motion } from 'framer-motion';
import { EASE_OUT } from './variants';

interface RevealProps {
  children: ReactNode;
  className?: string;
  delay?: number;
}

/** A short fade-and-lift the first time content scrolls into view. */
export function Reveal({ children, className, delay = 0 }: RevealProps) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '0px 0px -8% 0px' }}
      transition={{ duration: 0.5, ease: EASE_OUT, delay }}
    >
      {children}
    </motion.div>
  );
}
