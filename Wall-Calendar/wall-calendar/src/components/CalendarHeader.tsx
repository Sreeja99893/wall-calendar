"use client";

import { motion, AnimatePresence } from "framer-motion";
import { format } from "date-fns";
import { DateRange } from "@/types/calendar";

interface CalendarHeaderProps {
  viewDate: Date;
  range: DateRange;
  direction: number;
  onPrev: () => void;
  onNext: () => void;
  onToday: () => void;
  onClearRange: () => void;
}

const variants = {
  enter: (dir: number) => ({ opacity: 0, x: dir > 0 ? 32 : -32 }),
  center: { opacity: 1, x: 0 },
  exit:  (dir: number) => ({ opacity: 0, x: dir > 0 ? -32 : 32 }),
};

export default function CalendarHeader({
  viewDate, range, direction, onPrev, onNext, onToday, onClearRange,
}: CalendarHeaderProps) {
  const hasRange = range.start && range.end;
  const hasStart = range.start && !range.end;

  return (
    <div className="px-5 pt-5 pb-3 border-b border-parchment-300 dark:border-ink-700">
      <div className="flex items-center justify-between gap-2">
        {/* Prev */}
        <button
          onClick={onPrev}
          aria-label="Previous month"
          className="w-9 h-9 rounded-full flex items-center justify-center text-ink-500 dark:text-ink-300 hover:bg-burgundy-50 dark:hover:bg-burgundy-950 hover:text-burgundy-700 dark:hover:text-burgundy-300 transition-colors"
        >
          <svg width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path d="M15 18l-6-6 6-6"/></svg>
        </button>

        {/* Month + Year */}
        <div className="relative overflow-hidden flex-1 flex justify-center">
          <AnimatePresence mode="wait" custom={direction}>
            <motion.div
              key={format(viewDate, "yyyy-MM")}
              custom={direction}
              variants={variants}
              initial="enter"
              animate="center"
              exit="exit"
              transition={{ duration: 0.22, ease: "easeInOut" }}
              className="text-center"
            >
              <h2 className="font-serif text-2xl font-bold text-ink-900 dark:text-parchment-100 leading-tight">
                {format(viewDate, "MMMM")}
              </h2>
              <p className="font-sans text-xs tracking-widest text-ink-400 dark:text-ink-400 uppercase">
                {format(viewDate, "yyyy")}
              </p>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Next */}
        <button
          onClick={onNext}
          aria-label="Next month"
          className="w-9 h-9 rounded-full flex items-center justify-center text-ink-500 dark:text-ink-300 hover:bg-burgundy-50 dark:hover:bg-burgundy-950 hover:text-burgundy-700 dark:hover:text-burgundy-300 transition-colors"
        >
          <svg width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path d="M9 18l6-6-6-6"/></svg>
        </button>
      </div>

      {/* Today + Range info */}
      <div className="mt-2 flex items-center justify-between min-h-[24px]">
        <button
          onClick={onToday}
          className="text-xs font-sans text-burgundy-600 dark:text-burgundy-400 hover:text-burgundy-800 dark:hover:text-burgundy-200 transition-colors px-2 py-0.5 rounded hover:bg-burgundy-50 dark:hover:bg-burgundy-950"
        >
          Today
        </button>

        <AnimatePresence>
          {(hasRange || hasStart) && (
            <motion.div
              initial={{ opacity: 0, y: -6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              className="flex items-center gap-1.5"
            >
              <span className="text-xs font-sans text-ink-500 dark:text-ink-400">
                {hasRange
                  ? `${format(range.start!, "MMM d")} – ${format(range.end!, "MMM d")}`
                  : `From ${format(range.start!, "MMM d")}…`
                }
              </span>
              <button
                onClick={onClearRange}
                aria-label="Clear range"
                className="w-4 h-4 rounded-full bg-ink-200 dark:bg-ink-700 text-ink-500 dark:text-ink-400 hover:bg-burgundy-100 hover:text-burgundy-700 transition-colors flex items-center justify-center text-[10px]"
              >
                ×
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
