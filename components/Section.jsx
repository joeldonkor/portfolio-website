"use client";

import { motion } from "framer-motion";

export default function Section({ id, eyebrow, title, children }) {
  return (
    <section
      id={id}
      className="relative mx-auto max-w-6xl scroll-mt-24 px-5 py-24"
    >
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-80px" }}
        transition={{ duration: 0.6 }}
      >
        {eyebrow && (
          <p className="eyebrow mb-3 flex items-center gap-2">
            <span className="h-px w-6 bg-accent/60" />
            {eyebrow}
          </p>
        )}
        <h2 className="mb-10 text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
          {title}
        </h2>
        {children}
      </motion.div>
    </section>
  );
}
