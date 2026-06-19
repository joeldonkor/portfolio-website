"use client";

import Section from "./Section";
import { profile } from "@/data/content";

export default function Contact() {
  return (
    <Section id="contact" eyebrow="Contact" title="Let's build something">
      <div className="card relative overflow-hidden p-8 sm:p-12">
        <div className="pointer-events-none absolute -right-24 -top-24 h-64 w-64 rounded-full bg-accent/10 blur-[110px]" />
        <p className="max-w-xl text-lg text-muted-foreground">
          I&apos;m open to software engineering internships and graduate roles. Have a
          project, a question, or an opportunity? My inbox is always open.
        </p>

        <div className="mt-8 flex flex-wrap gap-3">
          <a
            href={`mailto:${profile.email}`}
            className="rounded-full bg-accent px-6 py-3 text-sm font-medium text-accent-foreground transition-opacity hover:opacity-90"
          >
            {profile.email}
          </a>
        </div>

        <div className="mt-8 flex gap-6 font-mono text-sm">
          <a
            href={profile.github}
            target="_blank"
            rel="noopener noreferrer"
            className="text-muted-foreground transition-colors hover:text-accent"
          >
            GitHub ↗
          </a>
          <a
            href={profile.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="text-muted-foreground transition-colors hover:text-accent"
          >
            LinkedIn ↗
          </a>
        </div>
      </div>
    </Section>
  );
}
