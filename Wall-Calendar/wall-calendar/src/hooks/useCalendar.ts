"use client";

import { useState, useCallback } from "react";
import { addMonths, subMonths } from "date-fns";
import { DateRange, SelectionState } from "@/types/calendar";

export function useCalendar() {
  const [viewDate, setViewDate] = useState<Date>(new Date());
  const [range, setRange] = useState<DateRange>({ start: null, end: null });
  const [selectionState, setSelectionState] = useState<SelectionState>("idle");
  const [hoverDate, setHoverDate] = useState<Date | null>(null);

  const goToPrevMonth = useCallback(() => {
    setViewDate((d) => subMonths(d, 1));
  }, []);

  const goToNextMonth = useCallback(() => {
    setViewDate((d) => addMonths(d, 1));
  }, []);

  const goToToday = useCallback(() => {
    setViewDate(new Date());
  }, []);

  /**
   * Date range selection logic:
   * - First click: set start, enter "selecting" mode
   * - Second click (same day as start): clear selection
   * - Second click: set end, return to "idle"
   */
  const handleDayClick = useCallback((date: Date) => {
    if (selectionState === "idle") {
      setRange({ start: date, end: null });
      setSelectionState("selecting");
    } else {
      if (range.start && date.getTime() === range.start.getTime()) {
        // Deselect
        setRange({ start: null, end: null });
        setSelectionState("idle");
      } else {
        // Finalize range — always put earlier date as start
        const [a, b] = range.start && date >= range.start
          ? [range.start, date]
          : [date, range.start!];
        setRange({ start: a, end: b });
        setSelectionState("idle");
        setHoverDate(null);
      }
    }
  }, [selectionState, range.start]);

  const handleDayHover = useCallback((date: Date | null) => {
    if (selectionState === "selecting") {
      setHoverDate(date);
    }
  }, [selectionState]);

  const clearRange = useCallback(() => {
    setRange({ start: null, end: null });
    setSelectionState("idle");
    setHoverDate(null);
  }, []);

  return {
    viewDate,
    range,
    selectionState,
    hoverDate,
    goToPrevMonth,
    goToNextMonth,
    goToToday,
    handleDayClick,
    handleDayHover,
    clearRange,
  };
}
