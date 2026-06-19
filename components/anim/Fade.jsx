"use client";

import { motion } from "framer-motion";

export function FadeUp({
  children,
  duration = 0.6,
  delay = 0,
  whileInView = false,
  className,
}) {
  const animation = {
    opacity: 1,
    y: 0,
    transition: { duration, ease: "easeInOut", delay },
  };
  return (
    <motion.div
      className={className}
      initial={{ y: 60, opacity: 0 }}
      whileInView={whileInView ? animation : undefined}
      animate={!whileInView ? animation : undefined}
      viewport={whileInView ? { once: true, margin: "-60px" } : undefined}
    >
      {children}
    </motion.div>
  );
}

export function FadeRight({
  children,
  duration = 0.5,
  delay = 0,
  whileInView = false,
  className,
}) {
  const animation = {
    opacity: 1,
    x: 0,
    transition: { duration, ease: "easeInOut", delay },
  };
  return (
    <motion.div
      className={className}
      initial={{ x: -60, opacity: 0 }}
      whileInView={whileInView ? animation : undefined}
      animate={!whileInView ? animation : undefined}
      viewport={whileInView ? { once: true, margin: "-40px" } : undefined}
    >
      {children}
    </motion.div>
  );
}
