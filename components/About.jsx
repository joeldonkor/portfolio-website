"use client";

import Section from "./Section";
import TiltCard from "./TiltCard";
import { about, profile } from "@/data/content";

export default function About() {
  return (
    <Section id="about" eyebrow="About" title="Who I am">
      <div className="grid items-start gap-10 md:grid-cols-[0.85fr_1.4fr]">
        <TiltCard src="/joel.png" alt={profile.name} />

        <div>
          <p className="text-lg leading-relaxed text-muted-foreground">
            {about.summary}
          </p>

          <div className="mt-8 grid grid-cols-3 gap-4">
            {about.highlights.map((h) => (
              <div key={h.label} className="card p-5 text-center sm:text-left">
                <div className="text-3xl font-semibold tracking-tight text-accent">
                  {h.value}
                </div>
                <div className="mt-1 text-sm text-muted-foreground">
                  {h.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </Section>
  );
}
