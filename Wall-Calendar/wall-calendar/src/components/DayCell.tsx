"use client";

import { motion } from "framer-motion";
import clsx from "clsx";
import { DayCellData, DateRange } from "@/types/calendar";
import {
  isRangeStart, isRangeEnd, isInRange, isInHoverRange,
} from "@/lib/calendarUtils";
import { isSameDay } from "date-fns";

interface DayCellProps {
  day: DayCellData;
  range: DateRange;
  hoverDate: Date | null;
  isSelecting: boolean;
  onClick: (date: Date) => void;
  onMouseEnter: (date: Date) => void;
  onMouseLeave: () => void;
}

export default function DayCell({
  day, range, hoverDate, isSelecting, onClick, onMouseEnter, onMouseLeave,
}: DayCellProps) {
  const { date, isCurrentMonth, isToday, isWeekend, isHoliday, holidayName } = day;

  const rangeStart   = isRangeStart(date, range);
  const rangeEnd     = isRangeEnd(date, range);
  const inRange      = isInRange(date, range);
  const inHover      = isSelecting && range.start && hoverDate
    ? isInHoverRange(date, range.start, hoverDate)
    : false;
  const isHoverEnd   = isSelecting && hoverDate && isSameDay(date, hoverDate);
  const isSingleStart = range.start && !range.end && isSameDay(date, range.start);

  const highlighted  = rangeStart || rangeEnd || inRange || inHover || !!isHoverEnd;

  return (
    <motion.button
      onClick={() => onClick(date)}
      onMouseEnter={() => onMouseEnter(date)}
      onMouseLeave={onMouseLeave}
      onTouchStart={() => onMouseEnter(date)}
      whileTap={{ scale: 0.92 }}
      aria-label={`${date.toDateString()}${holidayName ? ` — ${holidayName}` : ""}`}
      className={clsx(
        "relative flex flex-col items-center justify-start pt-1.5 pb-1 px-1 rounded-xl",
        "min-h-[52px] w-full text-center transition-colors duration-150 select-none",
        "focus:outline-none focus-visible:ring-2 focus-visible:ring-burgundy-500",
        {
          // Faded out-of-month
          "opacity-30": !isCurrentMonth,
          // Weekend tint (if in month)
          "text-burgundy-700 dark:text-burgundy-300": isWeekend && isCurrentMonth && !highlighted,
          // Regular day
          "text-ink-800 dark:text-parchment-100": !isWeekend && isCurrentMonth && !highlighted,
          // Range start/end: solid pill
          "bg-burgundy-700 dark:bg-burgundy-600 text-white rounded-xl shadow-day-hover": rangeStart || rangeEnd || isSingleStart,
          // In range: soft fill
          "bg-burgundy-100 dark:bg-burgundy-950 text-burgundy-900 dark:text-burgundy-200 rounded-none":
            inRange && !rangeStart && !rangeEnd,
          // Hover preview
          "bg-burgundy-50 dark:bg-burgundy-900/40 text-burgundy-800 dark:text-burgundy-300":
            (inHover || isHoverEnd) && !rangeStart && !rangeEnd,
          // Today ring
          "ring-2 ring-burgundy-400 ring-offset-1": isToday && !rangeStart && !rangeEnd,
          // Hover (not selecting)
          "hover:bg-parchment-100 dark:hover:bg-ink-700": !highlighted && !rangeStart && !rangeEnd,
        }
      )}
    >
      {/* Round caps for range start/end */}
      {(rangeStart || rangeEnd) && range.start && range.end && (
        <span
          className={clsx(
            "absolute inset-y-0 w-1/2 bg-burgundy-100 dark:bg-burgundy-950",
            rangeStart ? "right-0 rounded-r-none" : "left-0 rounded-l-none",
          )}
          aria-hidden
        />
      )}

      <span className={clsx(
        "relative z-10 text-sm font-sans leading-none font-medium",
        isToday && !rangeStart && !rangeEnd && "text-burgundy-700 dark:text-burgundy-300",
      )}>
        {date.getDate()}
      </span>

      {/* Holiday dot */}
      {isHoliday && isCurrentMonth && (
        <span
          className={clsx(
            "relative z-10 mt-0.5 w-1 h-1 rounded-full",
            rangeStart || rangeEnd
              ? "bg-white/70"
              : "bg-burgundy-400 dark:bg-burgundy-500"
          )}
          title={holidayName}
          aria-hidden
        />
      )}

      {/* Holiday label (tiny) */}
      {isHoliday && isCurrentMonth && holidayName && (
        <span className={clsx(
          "hidden sm:block relative z-10 text-[8px] leading-none mt-0.5 truncate w-full text-center font-sans",
          rangeStart || rangeEnd
            ? "text-white/70"
            : "text-ink-400 dark:text-ink-500"
        )}>
          {holidayName.split(" ")[0]}
        </span>
      )}
    </motion.button>
  );
}
