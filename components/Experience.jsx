"use client";

import { useRef } from "react";
import { motion, useScroll } from "framer-motion";
import Section from "./Section";
import { experience } from "@/data/content";

function TimelineIcon({ targetRef }) {
  const { scrollYProgress } = useScroll({
    target: targetRef,
    offset: ["center end", "center center"],
    layoutEffect: false,
  });

  return (
    <figure className="absolute left-0 top-0 -translate-x-1/2">
      <svg width="60" height="60" viewBox="0 0 100 100">
        {/* static outer ring */}
        <circle
          cx="50"
          cy="50"
          r="20"
          className="fill-background stroke-border"
          strokeWidth="3"
        />
        {/* ring that fills as the item scrolls into view */}
        <motion.circle
          cx="50"
          cy="50"
          r="20"
          className="fill-none stroke-accent"
          strokeWidth="5"
          transform="rotate(-90 50 50)"
          style={{ pathLength: scrollYProgress }}
        />
        {/* center dot */}
        <circle cx="50" cy="50" r="8" className="fill-accent" />
      </svg>
    </figure>
  );
}

function ExperienceItem({ job }) {
  const ref = useRef(null);
  return (
    <li ref={ref} className="relative pb-12 pl-16 last:pb-0">
      <TimelineIcon targetRef={ref} />
      <motion.div
        initial={{ y: 40, opacity: 0 }}
        whileInView={{ y: 0, opacity: 1 }}
        viewport={{ once: true }}
        transition={{ type: "spring", duration: 0.5 }}
      >
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <h3 className="text-lg font-semibold text-foreground sm:text-xl">
            {job.role} <span className="text-accent">@ {job.company}</span>
          </h3>
          <span className="font-mono text-xs text-muted-foreground">
            {job.period} · {job.location}
          </span>
        </div>
        <ul className="mt-3 space-y-2">
          {job.points.map((p, j) => (
            <li key={j} className="flex gap-2.5 text-muted-foreground">
              <span className="mt-2.5 h-1 w-1 shrink-0 rounded-full bg-accent/70" />
              <span>{p}</span>
            </li>
          ))}
        </ul>
      </motion.div>
    </li>
  );
}

export default function Experience() {
  return (
    <Section id="experience" eyebrow="Career" title="Experience">
      <div className="relative mx-auto max-w-3xl">
        {/* vertical rail behind the icons */}
        <span className="absolute left-[30px] top-2 h-[calc(100%-1rem)] w-px bg-border" />
        <ul className="relative">
          {experience.map((job, i) => (
            <ExperienceItem key={i} job={job} />
          ))}
        </ul>
      </div>
    </Section>
  );
}
