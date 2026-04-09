import {
  startOfMonth,
  endOfMonth,
  startOfWeek,
  endOfWeek,
  eachDayOfInterval,
  isSameMonth,
  isToday,
  isWeekend,
  isSameDay,
  isWithinInterval,
  format,
} from "date-fns";
import { DayCellData, DateRange } from "@/types/calendar";
import { getHolidayName } from "./holidays";

/**
 * Build the full 6-row grid of days for a given month view.
 */
export function buildCalendarDays(viewDate: Date): DayCellData[] {
  const monthStart = startOfMonth(viewDate);
  const monthEnd   = endOfMonth(viewDate);
  const gridStart  = startOfWeek(monthStart, { weekStartsOn: 0 }); // Sun
  const gridEnd    = endOfWeek(monthEnd,     { weekStartsOn: 0 });

  return eachDayOfInterval({ start: gridStart, end: gridEnd }).map((date) => {
    const holidayName = getHolidayName(date);
    return {
      date,
      isCurrentMonth: isSameMonth(date, viewDate),
      isToday:        isToday(date),
      isWeekend:      isWeekend(date),
      isHoliday:      !!holidayName,
      holidayName,
    };
  });
}

/** Is a date the start of the selected range? */
export function isRangeStart(date: Date, range: DateRange): boolean {
  return !!range.start && isSameDay(date, range.start);
}

/** Is a date the end of the selected range? */
export function isRangeEnd(date: Date, range: DateRange): boolean {
  return !!range.end && isSameDay(date, range.end);
}

/** Is a date strictly inside the selected range (not start or end)? */
export function isInRange(date: Date, range: DateRange): boolean {
  if (!range.start || !range.end) return false;
  const [a, b] = range.start <= range.end
    ? [range.start, range.end]
    : [range.end, range.start];
  return isWithinInterval(date, { start: a, end: b }) &&
    !isSameDay(date, a) && !isSameDay(date, b);
}

/** Preview range: start selected, user hovering over hoverDate */
export function isInHoverRange(date: Date, start: Date, hoverDate: Date): boolean {
  const [a, b] = start <= hoverDate ? [start, hoverDate] : [hoverDate, start];
  return isWithinInterval(date, { start: a, end: b }) &&
    !isSameDay(date, a) && !isSameDay(date, b);
}

/** localStorage key for month notes */
export function monthKey(date: Date): string {
  return format(date, "yyyy-MM");
}
