"use client";

import { AnimatePresence, motion } from "framer-motion";
import { format } from "date-fns";
import { DayCellData, DateRange } from "@/types/calendar";
import DayCell from "./DayCell";

const DAY_LABELS = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

interface CalendarGridProps {
  days: DayCellData[];
  range: DateRange;
  hoverDate: Date | null;
  isSelecting: boolean;
  direction: number;
  viewKey: string;
  onDayClick: (date: Date) => void;
  onDayHover: (date: Date | null) => void;
}

const gridVariants = {
  enter: (dir: number) => ({ opacity: 0, x: dir > 0 ? 40 : -40 }),
  center: { opacity: 1, x: 0 },
  exit:  (dir: number) => ({ opacity: 0, x: dir > 0 ? -40 : 40 }),
};

export default function CalendarGrid({
  days, range, hoverDate, isSelecting, direction, viewKey,
  onDayClick, onDayHover,
}: CalendarGridProps) {
  return (
    <div className="px-4 pb-4 pt-2 flex-1 flex flex-col">
      {/* Day-of-week headers */}
      <div className="grid grid-cols-7 mb-1">
        {DAY_LABELS.map((label) => (
          <div
            key={label}
            className="text-center text-[11px] font-sans font-medium tracking-wider text-ink-400 dark:text-ink-500 uppercase py-1"
          >
            {label}
          </div>
        ))}
      </div>

      {/* Day cells grid — animated on month change */}
      <AnimatePresence mode="wait" custom={direction}>
        <motion.div
          key={viewKey}
          custom={direction}
          variants={gridVariants}
          initial="enter"
          animate="center"
          exit="exit"
          transition={{ duration: 0.22, ease: "easeInOut" }}
          className="grid grid-cols-7 gap-y-0.5 flex-1"
          onMouseLeave={() => onDayHover(null)}
        >
          {days.map((day) => (
            <DayCell
              key={format(day.date, "yyyy-MM-dd")}
              day={day}
              range={range}
              hoverDate={hoverDate}
              isSelecting={isSelecting}
              onClick={onDayClick}
              onMouseEnter={onDayHover}
              onMouseLeave={() => onDayHover(null)}
            />
          ))}
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
