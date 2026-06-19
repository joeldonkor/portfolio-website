"use client";

import { motion } from "framer-motion";

const Path = (props) => (
  <motion.path
    fill="transparent"
    strokeWidth="3"
    stroke="currentColor"
    strokeLinecap="round"
    {...props}
  />
);

// Repo's MenuLogo: a ring pill containing a hamburger that morphs to an X.
export default function MenuButton({ open, toggle }) {
  return (
    <button
      aria-label={open ? "close menu" : "open menu"}
      onClick={toggle}
      className="relative z-[60] flex h-12 w-12 select-none items-center justify-center rounded-full bg-zinc-100 p-3 font-semibold text-accent shadow-md ring-1 ring-zinc-200 backdrop-blur-md dark:bg-zinc-900 dark:ring-accent/50 md:hidden"
    >
      <motion.svg
        width="100%"
        height="100%"
        viewBox="0 0 23 23"
        animate={open ? "open" : "close"}
        initial={false}
      >
        <Path
          variants={{
            close: { d: "M 2 2.5 L 20 2.5" },
            open: { d: "M 3 16.5 L 17 2.5" },
          }}
        />
        <Path
          d="M 2 9.423 L 20 9.423"
          variants={{
            close: { opacity: 1 },
            open: { opacity: 0 },
          }}
          transition={{ duration: 0.1 }}
        />
        <Path
          variants={{
            close: { d: "M 2 16.346 L 20 16.346" },
            open: { d: "M 3 2.5 L 17 16.346" },
          }}
        />
      </motion.svg>
    </button>
  );
}
