'use client';
import { motion, useReducedMotion } from 'motion/react';
import type { ReactNode } from 'react';
export function Reveal({ children }: { children: ReactNode }) {
  const reduced = useReducedMotion();
  return <motion.div initial={false} whileInView={reduced ? undefined : { opacity: [0.7, 1], y: [12, 0] }} viewport={{ once: true, amount: 0.1 }} transition={{ duration: 0.5 }}>{children}</motion.div>;
}
