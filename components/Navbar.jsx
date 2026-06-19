"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import ThemeToggle from "./ThemeToggle";
import MenuButton from "./MenuButton";
import MobileMenu from "./MobileMenu";

const links = [
  { href: "#about", label: "About" },
  { href: "#experience", label: "Experience" },
  { href: "#projects", label: "Projects" },
  { href: "#skills", label: "Skills" },
  { href: "#contact", label: "Contact" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(links[0].href);

  // scroll-spy: mirror the repo's route-based active state on a single page
  useEffect(() => {
    const sections = links
      .map((l) => document.getElementById(l.href.slice(1)))
      .filter(Boolean);

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setActive(`#${e.target.id}`);
        });
      },
      { rootMargin: "-45% 0px -50% 0px", threshold: 0 },
    );

    sections.forEach((s) => observer.observe(s));
    return () => observer.disconnect();
  }, []);

  return (
    <header className="sticky top-0 z-50 mt-2 px-6 py-8 sm:mt-8 sm:px-14 md:px-20">
      <div className="mx-auto flex items-center justify-between lg:max-w-7xl">
        <a
          href="#top"
          aria-label="Joel — home"
          className="font-mono text-xl font-bold tracking-tight text-foreground"
        >
          joel<span className="text-accent">.dev</span>
        </a>

        <nav className="hidden items-center gap-2 rounded-full px-2 py-2 shadow-md ring-1 ring-zinc-200 backdrop-blur-md dark:ring-accent/50 md:flex">
          <ul className="flex gap-2 text-sm font-medium">
            {links.map((link) => {
              const isActive = active === link.href;
              return (
                <li
                  key={link.href}
                  className="my-3 transition-transform duration-100 hover:scale-[1.1]"
                >
                  <a
                    href={link.href}
                    onClick={() => setActive(link.href)}
                    className={`${
                      isActive
                        ? "font-semibold text-background dark:hover:text-foreground"
                        : "text-foreground"
                    } group relative mx-3 rounded-full px-3 py-2 transition-colors duration-200`}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="tab-pill"
                        transition={{
                          type: "spring",
                          stiffness: 300,
                          damping: 30,
                        }}
                        className="absolute inset-0 -z-10 rounded-full bg-accent group-hover:bg-accent/80"
                      />
                    )}
                    {link.label}
                  </a>
                </li>
              );
            })}
          </ul>
          <ThemeToggle className="ml-2 mr-2 h-6 w-6" />
        </nav>

        <AnimatePresence>
          <MenuButton open={open} toggle={() => setOpen((v) => !v)} />
        </AnimatePresence>
      </div>

      <MobileMenu open={open} setOpen={setOpen} links={links} />
    </header>
  );
}
