"use client";

import {
  SiJavascript,
  SiHtml5,
  SiCss,
  SiReact,
  SiNextdotjs,
  SiExpo,
  SiTailwindcss,
  SiFigma,
  SiFramer,
  SiNodedotjs,
  SiFirebase,
  SiSocketdotio,
  SiOpenai,
  SiGithub,
  SiGithubactions,
  SiVercel,
} from "react-icons/si";
import { TbApi, TbPalette, TbRefresh, TbCode } from "react-icons/tb";

import Section from "./Section";
import { FadeRight } from "./anim/Fade";
import { skills } from "@/data/content";

const ICONS = {
  JavaScript: SiJavascript,
  HTML5: SiHtml5,
  CSS3: SiCss,
  "React.js": SiReact,
  "Next.js": SiNextdotjs,
  "React Native (Expo)": SiExpo,
  "Tailwind CSS": SiTailwindcss,
  Figma: SiFigma,
  "Framer Motion": SiFramer,
  "UI/UX": TbPalette,
  "Node.js": SiNodedotjs,
  "REST APIs": TbApi,
  Firebase: SiFirebase,
  WebSockets: SiSocketdotio,
  "LLM APIs": SiOpenai,
  "Git/GitHub": SiGithub,
  "GitHub Actions": SiGithubactions,
  Vercel: SiVercel,
  "Agile/Scrum": TbRefresh,
};

export default function Skills() {
  return (
    <Section id="skills" eyebrow="Toolbox" title="Skills & Tools">
      <div className="space-y-8">
        {skills.map((s) => (
          <div key={s.group}>
            <span className="font-mono text-xs uppercase tracking-wider text-muted-foreground">
              {s.group}
            </span>
            <div className="mt-3 flex flex-wrap gap-3">
              {s.items.map((item, i) => {
                const Icon = ICONS[item] || TbCode;
                return (
                  <FadeRight
                    key={item}
                    duration={0.4}
                    delay={0.05 + i * 0.06}
                    whileInView
                  >
                    <div className="flex w-max items-center gap-2 rounded-lg border border-border bg-muted/40 px-4 py-2.5 text-sm text-foreground transition-colors hover:border-accent/50 hover:text-accent">
                      <Icon className="h-5 w-5" aria-hidden />
                      <span className="font-medium">{item}</span>
                    </div>
                  </FadeRight>
                );
              })}
            </div>
          </div>
        ))}
      </div>
    </Section>
  );
}
