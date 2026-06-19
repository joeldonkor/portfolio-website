"use client";

import { motion } from "framer-motion";
import { FiExternalLink } from "react-icons/fi";
import Section from "./Section";
import Carousel from "./Carousel";
import { projects } from "@/data/content";

const toHashtag = (t) => "#" + t.replace(/[^a-zA-Z0-9]/g, "").toLowerCase();

// deterministic hue from a string so each project gets a stable color
const hueFromString = (s) => {
  let h = 0;
  for (let i = 0; i < s.length; i++) h = (h * 31 + s.charCodeAt(i)) % 360;
  return h;
};

// Branded gradient cover used until real screenshots are added.
function PlaceholderCover({ title }) {
  const hue = hueFromString(title);
  return (
    <div
      className="relative flex w-full items-center justify-center overflow-hidden"
      style={{
        aspectRatio: 2.1,
        backgroundImage: `linear-gradient(135deg, hsl(${hue} 45% 22%), hsl(183 50% 20%))`,
      }}
    >
      <span className="absolute -right-2 bottom-[-1.5rem] select-none text-[7rem] font-black leading-none text-white/10">
        {title.charAt(0)}
      </span>
      <span className="z-10 px-4 text-center font-mono text-xs uppercase tracking-[0.2em] text-white/70">
        {title}
      </span>
    </div>
  );
}

export default function Projects() {
  return (
    <Section id="projects" eyebrow="Work" title="Featured Projects">
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {projects.map((p, i) => {
          const images = p.images || [];
          return (
            <motion.article
              key={p.title}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.45, delay: (i % 3) * 0.07 }}
              className="card card-hover group flex flex-col overflow-hidden"
            >
              <div className="relative">
                {images.length ? (
                  <Carousel images={images} aspectRatio={2.1} />
                ) : (
                  <PlaceholderCover title={p.title} />
                )}
                {p.featured && (
                  <span className="absolute right-3 top-3 z-10 rounded-full bg-background/80 px-2 py-0.5 font-mono text-[10px] uppercase tracking-wider text-accent backdrop-blur">
                    Featured
                  </span>
                )}
              </div>

              <div className="flex flex-1 flex-col p-6">
                <h3 className="text-lg font-medium text-foreground">
                  {p.title}
                </h3>
                <p className="mt-1 text-sm text-accent">{p.role}</p>
                <p className="mt-3 flex-1 text-sm leading-relaxed text-muted-foreground">
                  {p.blurb}
                </p>

                <div className="mt-4 flex flex-wrap gap-x-3 gap-y-1.5">
                  {p.tags.map((t) => (
                    <span key={t} className="tag">
                      {toHashtag(t)}
                    </span>
                  ))}
                </div>

                {p.link && (
                  <a
                    href={p.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-5 inline-flex items-center gap-1.5 text-sm font-medium text-foreground transition-colors hover:text-accent"
                  >
                    <FiExternalLink className="h-4 w-4" />
                    {p.linkLabel}
                  </a>
                )}
              </div>
            </motion.article>
          );
        })}
      </div>
    </Section>
  );
}
