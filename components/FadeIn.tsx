'use client';

import { motion } from 'motion/react';
import { ReactNode } from 'react';

export function FadeIn({ 
  children, 
  delay = 0, 
  className = '', 
  direction = 'up' 
}: { 
  children: ReactNode, 
  delay?: number, 
  className?: string, 
  direction?: 'up' | 'down' | 'left' | 'right' | 'none' 
}) {
  const directions = {
    up: { y: 40, x: 0 },
    down: { y: -40, x: 0 },
    left: { x: 40, y: 0 },
    right: { x: -40, y: 0 },
    none: { x: 0, y: 0 }
  };

  return (
    <motion.div
      initial={{ opacity: 0, ...directions[direction] }}
      whileInView={{ opacity: 1, x: 0, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 1, delay, ease: [0.16, 1, 0.3, 1] }}
      className={className}
    >
      {children}
    </motion.div>
  );
}
