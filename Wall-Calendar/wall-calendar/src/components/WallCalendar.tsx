"use client";

import { useState, useRef } from "react";
import { format } from "date-fns";
import { useCalendar } from "@/hooks/useCalendar";
import { useNotes } from "@/hooks/useNotes";
import { useTheme } from "@/hooks/useTheme";
import { buildCalendarDays } from "@/lib/calendarUtils";
import HeroSection from "./HeroSection";
import CalendarHeader from "./CalendarHeader";
import CalendarGrid from "./CalendarGrid";
import NotesPanel from "./NotesPanel";
import ThemeToggle from "./ThemeToggle";

export default function WallCalendar() {
  const {
    viewDate, range, selectionState, hoverDate,
    goToPrevMonth, goToNextMonth, goToToday,
    handleDayClick, handleDayHover, clearRange,
  } = useCalendar();

  const { note, setNote, isMounted } = useNotes(viewDate);
  const { isDark, toggleTheme } = useTheme();

  // Track direction for animation
  const [direction, setDirection] = useState(1);
  const prevDateRef = useRef(viewDate);

  const handlePrev = () => { setDirection(-1); goToPrevMonth(); };
  const handleNext = () => { setDirection(1);  goToNextMonth(); };

  const days = buildCalendarDays(viewDate);
  const viewKey = format(viewDate, "yyyy-MM");

  return (
    <>
      <ThemeToggle isDark={isDark} onToggle={toggleTheme} />

      {/* Outer page background */}
      <div
        className="min-h-screen bg-parchment-100 dark:bg-ink-950 flex items-center justify-center p-4 sm:p-8 transition-colors duration-300"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='400' height='400'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.65' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='400' height='400' filter='url(%23n)' opacity='0.03'/%3E%3C/svg%3E")`,
        }}
      >
        {/* Calendar card */}
        <div
          className="w-full max-w-4xl bg-parchment-50 dark:bg-ink-900 rounded-2xl shadow-calendar overflow-hidden flex flex-col md:flex-row transition-colors duration-300"
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='300' height='300'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.75' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='300' height='300' filter='url(%23n)' opacity='0.025'/%3E%3C/svg%3E")`,
          }}
        >
          {/* Hero */}
          <HeroSection viewDate={viewDate} />

          {/* Right panel */}
          <div className="flex flex-col flex-1 min-w-0">
            {/* Top torn-paper edge */}
            <div
              className="h-3 w-full flex-shrink-0 bg-parchment-50 dark:bg-ink-900"
              style={{
                maskImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 1200 12'%3E%3Cpath d='M0 0 Q30 10 60 4 Q90 0 120 8 Q150 12 180 5 Q210 0 240 9 Q270 12 300 4 Q330 0 360 8 Q390 12 420 4 Q450 0 480 7 Q510 12 540 4 Q570 0 600 9 Q630 12 660 4 Q690 0 720 8 Q750 12 780 4 Q810 0 840 7 Q870 12 900 4 Q930 0 960 9 Q990 12 1020 4 Q1050 0 1080 8 Q1110 12 1140 5 Q1170 0 1200 8 L1200 0 Z' fill='white'/%3E%3C/svg%3E")`,
                maskSize: "100% 100%",
                WebkitMaskImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 1200 12'%3E%3Cpath d='M0 0 Q30 10 60 4 Q90 0 120 8 Q150 12 180 5 Q210 0 240 9 Q270 12 300 4 Q330 0 360 8 Q390 12 420 4 Q450 0 480 7 Q510 12 540 4 Q570 0 600 9 Q630 12 660 4 Q690 0 720 8 Q750 12 780 4 Q810 0 840 7 Q870 12 900 4 Q930 0 960 9 Q990 12 1020 4 Q1050 0 1080 8 Q1110 12 1140 5 Q1170 0 1200 8 L1200 0 Z' fill='white'/%3E%3C/svg%3E")`,
                WebkitMaskSize: "100% 100%",
                background: "var(--torn-edge, #fdfaf5)",
              }}
              aria-hidden
            />

            {/* Calendar header */}
            <CalendarHeader
              viewDate={viewDate}
              range={range}
              direction={direction}
              onPrev={handlePrev}
              onNext={handleNext}
              onToday={goToToday}
              onClearRange={clearRange}
            />

            {/* Calendar grid */}
            <CalendarGrid
              days={days}
              range={range}
              hoverDate={hoverDate}
              isSelecting={selectionState === "selecting"}
              direction={direction}
              viewKey={viewKey}
              onDayClick={handleDayClick}
              onDayHover={handleDayHover}
            />

            {/* Notes panel */}
            <NotesPanel
              viewDate={viewDate}
              note={note}
              range={range}
              isMounted={isMounted}
              onNoteChange={setNote}
            />

            {/* Selection hint */}
            <div className="px-5 pb-4 pt-0">
              <p className="text-[10px] font-sans text-ink-300 dark:text-ink-600 text-center">
                {selectionState === "selecting"
                  ? "Click a second date to complete your range"
                  : "Click any date to start selecting a range"}
              </p>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
