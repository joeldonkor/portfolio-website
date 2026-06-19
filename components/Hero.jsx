"use client";

import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { FadeUp } from "./anim/Fade";
import { profile } from "@/data/content";

const KEYWORDS = ["fintech", "AI", "Google Play", "App Store", "web", "mobile"];

// Wrap known keywords in the tagline with an accent span.
function highlight(text) {
  const pattern = new RegExp(`(${KEYWORDS.join("|")})`, "gi");
  return text.split(pattern).map((part, i) =>
    KEYWORDS.some((k) => k.toLowerCase() === part.toLowerCase()) ? (
      <span key={i} className="font-semibold text-accent">
        {part}
      </span>
    ) : (
      <span key={i}>{part}</span>
    ),
  );
}

export default function Hero() {
  const ref = useRef(null);
  const [scrollY, setScrollY] = useState(0);

  useEffect(() => {
    const onScroll = () => setScrollY(window.scrollY);
    document.addEventListener("scroll", onScroll);
    return () => document.removeEventListener("scroll", onScroll);
  }, []);

  let progress = 0;
  if (ref.current) {
    progress = Math.min(1, scrollY / ref.current.clientHeight);
  }

  return (
    <motion.section
      ref={ref}
      id="top"
      animate={{ transform: `translateY(${progress * 18}vh)` }}
      transition={{ type: "spring", stiffness: 100 }}
      className="relative flex min-h-screen items-center overflow-hidden px-5"
    >
      <div className="mx-auto w-full max-w-6xl">
        <FadeUp duration={0.6}>
          <span className="inline-flex items-center gap-2 rounded-full border border-border px-3.5 py-1.5 text-xs text-muted-foreground">
            <span className="relative flex h-1.5 w-1.5">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent opacity-75" />
              <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-accent" />
            </span>
            Available for software engineering roles
          </span>

          <h1 className="mt-6 text-5xl font-bold leading-[1.02] tracking-tight text-accent sm:text-7xl xl:text-8xl">
            {profile.name}
          </h1>

          <p className="mt-4 text-xl font-semibold text-foreground sm:text-3xl">
            {profile.role}{" "}
            <span className="text-muted-foreground">· {profile.location}</span>
          </p>
        </FadeUp>

        <FadeUp duration={0.6} delay={0.15}>
          <p className="mt-6 max-w-2xl text-base leading-relaxed text-muted-foreground sm:text-lg">
            {highlight(profile.tagline)}
          </p>

          <div className="mt-9 flex flex-wrap gap-3">
            <a
              href="#projects"
              className="rounded-full bg-accent px-6 py-3 text-sm font-medium text-accent-foreground transition-opacity hover:opacity-90"
            >
              View my work
            </a>
            <a
              href="#contact"
              className="rounded-full border border-border px-6 py-3 text-sm font-medium text-foreground transition-colors hover:border-accent/50"
            >
              Get in touch
            </a>
          </div>

          <div className="mt-9 flex gap-5 font-mono text-xs text-muted-foreground">
            <a
              href={profile.github}
              target="_blank"
              rel="noopener noreferrer"
              className="transition-colors hover:text-accent"
            >
              GitHub
            </a>
            <a
              href={profile.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="transition-colors hover:text-accent"
            >
              LinkedIn
            </a>
            <a
              href={`mailto:${profile.email}`}
              className="transition-colors hover:text-accent"
            >
              Email
            </a>
          </div>
        </FadeUp>
      </div>

      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 font-mono text-[10px] uppercase tracking-[0.3em] text-muted-foreground">
        scroll
      </div>
    </motion.section>
  );
}
