"use client";

import { useState } from "react";
import { AnimatePresence, motion, wrap } from "framer-motion";
import { FiChevronLeft, FiChevronRight } from "react-icons/fi";

const variants = {
  enter: (dir) => ({ x: dir > 0 ? 120 : -120, opacity: 0 }),
  center: { zIndex: 1, x: 0, opacity: 1 },
  exit: (dir) => ({ zIndex: 0, x: dir < 0 ? 120 : -120, opacity: 0 }),
};

const swipeConfidence = 10000;
const swipePower = (offset, velocity) => Math.abs(offset) * velocity;

// Swipeable image carousel. `images` is an array of src strings.
export default function Carousel({ images, aspectRatio = 2.1 }) {
  const [[page, direction], setPage] = useState([0, 0]);
  const index = wrap(0, images.length, page);
  const paginate = (dir) => setPage([page + dir, dir]);

  return (
    <div
      className="relative w-full overflow-hidden bg-muted"
      style={{ aspectRatio }}
    >
      <AnimatePresence initial={false} custom={direction}>
        <motion.img
          key={page}
          src={images[index]}
          alt=""
          loading="lazy"
          className="absolute h-full w-full object-cover"
          custom={direction}
          variants={variants}
          initial="enter"
          animate="center"
          exit="exit"
          transition={{
            x: { type: "spring", stiffness: 300, damping: 30 },
            opacity: { duration: 0.2 },
          }}
          drag="x"
          dragConstraints={{ left: 0, right: 0 }}
          dragElastic={1}
          onDragEnd={(e, { offset, velocity }) => {
            const swipe = swipePower(offset.x, velocity.x);
            if (swipe < -swipeConfidence) paginate(1);
            else if (swipe > swipeConfidence) paginate(-1);
          }}
        />
      </AnimatePresence>

      {images.length > 1 && (
        <div className="absolute bottom-0 z-10 flex h-10 w-full items-center justify-center gap-2">
          <button
            aria-label="Previous"
            onClick={() => paginate(-1)}
            className="hidden text-white/80 hover:text-white lg:inline-block"
          >
            <FiChevronLeft />
          </button>
          {images.map((_, i) => (
            <span
              key={i}
              className={`h-2 w-2 rounded-full ${
                i === index ? "bg-accent" : "bg-white/50"
              }`}
            />
          ))}
          <button
            aria-label="Next"
            onClick={() => paginate(1)}
            className="hidden text-white/80 hover:text-white lg:inline-block"
          >
            <FiChevronRight />
          </button>
        </div>
      )}
    </div>
  );
}
