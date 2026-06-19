"use client";

import { useEffect, useRef } from "react";
import { useTheme } from "next-themes";

import { cursorTrail } from "@/lib/cursor-trail";

export default function CursorTrailCanvas({ className, style }) {
  const refCanvas = useRef(null);
  const { resolvedTheme } = useTheme();

  useEffect(() => {
    // skip on touch-only / reduced-motion for performance + accessibility
    if (
      window.matchMedia?.("(prefers-reduced-motion: reduce)").matches ||
      window.matchMedia?.("(pointer: coarse)").matches
    ) {
      return;
    }

    const { cleanUp, renderTrailCursor } = cursorTrail({ ref: refCanvas });
    renderTrailCursor();
    return () => cleanUp();
    // re-init so the trail picks up the new --accent on theme change
  }, [resolvedTheme]);

  return <canvas ref={refCanvas} className={className} style={style} />;
}
