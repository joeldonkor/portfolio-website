"use client";

import { useEffect } from "react";
import { AnimatePresence, motion } from "framer-motion";
import ThemeToggle from "./ThemeToggle";

export default function MobileMenu({ open, setOpen, links }) {
  // lock scroll while open + close on Escape
  useEffect(() => {
    if (!open) return;
    const onKey = (e) => e.key === "Escape" && setOpen(false);
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [open, setOpen]);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0, y: -16 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -16 }}
          transition={{ duration: 0.25, ease: "easeOut" }}
          className="fixed inset-0 z-50 flex flex-col items-center justify-center gap-8 border-b-2 border-accent/20 bg-background/95 backdrop-blur-md md:hidden"
        >
          <ul className="flex flex-col items-center gap-7">
            {links.map((l, i) => (
              <motion.li
                key={l.href}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.06 * i + 0.1 }}
              >
                <a
                  href={l.href}
                  onClick={() => setOpen(false)}
                  className="group relative text-3xl font-medium text-foreground"
                >
                  {l.label}
                  <span className="absolute -bottom-1 left-0 h-0.5 w-0 rounded-full bg-accent transition-all duration-300 group-hover:w-full" />
                </a>
              </motion.li>
            ))}
          </ul>
          <ThemeToggle className="h-8 w-8" />
        </motion.div>
      )}
    </AnimatePresence>
  );
}
