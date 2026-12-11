"use client";

import type { ReactNode } from "react";
import { motion, useReducedMotion } from "framer-motion";

interface ImageRevealProps {
  children: ReactNode;
  delay?: number;
  className?: string;
}

const EDITORIAL_EASE = [0.22, 1, 0.36, 1] as const;

export function ImageReveal({
  children,
  delay = 0,
  className = "",
}: ImageRevealProps) {
  const prefersReduced = useReducedMotion();

  if (prefersReduced) {
    return <div className={`overflow-hidden ${className}`}>{children}</div>;
  }

  return (
    <div className={`overflow-hidden ${className}`}>
      <motion.div
        initial={{ opacity: 0, scale: 1.08 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.8, delay, ease: EDITORIAL_EASE }}
        className="w-full h-full transition-transform duration-700 ease-out hover:scale-105"
      >
        {children}
      </motion.div>
    </div>
  );
}
