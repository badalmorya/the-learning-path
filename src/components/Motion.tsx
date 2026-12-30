import React from 'react';
import { motion } from 'framer-motion';

// Shared calm editorial bezier (inspired by physical paper & smooth deceleration)
export const EASE_EDITORIAL = [0.22, 1, 0.36, 1] as const;

export const PageTransition: React.FC<{ children: React.ReactNode; routeKey: string }> = ({
  children,
  routeKey,
}) => (
  <motion.div
    key={routeKey}
    initial={{ opacity: 0, y: 8 }}
    animate={{ opacity: 1, y: 0 }}
    exit={{ opacity: 0, y: -6 }}
    transition={{ duration: 0.32, ease: EASE_EDITORIAL }}
  >
    {children}
  </motion.div>
);

export const Reveal: React.FC<{
  children: React.ReactNode;
  delay?: number;
  className?: string;
}> = ({ children, delay = 0, className = '' }) => (
  <motion.div
    initial={{ opacity: 0, y: 14 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, amount: 0.12 }}
    transition={{ duration: 0.45, delay, ease: EASE_EDITORIAL }}
    className={className}
  >
    {children}
  </motion.div>
);
