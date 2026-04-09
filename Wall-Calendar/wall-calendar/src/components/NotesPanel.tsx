"use client";

import { useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { format } from "date-fns";
import { DateRange } from "@/types/calendar";
import clsx from "clsx";

interface NotesPanelProps {
  viewDate: Date;
  note: string;
  range: DateRange;
  isMounted: boolean;
  onNoteChange: (value: string) => void;
}

export default function NotesPanel({
  viewDate, note, range, isMounted, onNoteChange,
}: NotesPanelProps) {
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  // Auto-resize textarea
  useEffect(() => {
    const ta = textareaRef.current;
    if (!ta) return;
    ta.style.height = "auto";
    ta.style.height = `${Math.max(ta.scrollHeight, 80)}px`;
  }, [note]);

  const hasRange = range.start && range.end;
  const charCount = note.length;
  const MAX_CHARS = 500;

  return (
    <div className="border-t border-parchment-300 dark:border-ink-700 px-5 py-4">
      {/* Header */}
      <div className="flex items-start justify-between mb-3">
        <div>
          <h3 className="font-serif text-base font-semibold text-ink-800 dark:text-parchment-200 leading-tight">
            Notes
          </h3>
          <p className="text-[11px] font-sans text-ink-400 dark:text-ink-500 mt-0.5">
            {format(viewDate, "MMMM yyyy")}
            {hasRange && (
              <span className="ml-1 text-burgundy-600 dark:text-burgundy-400">
                · {format(range.start!, "MMM d")}–{format(range.end!, "d")}
              </span>
            )}
          </p>
        </div>

        {/* Decorative sticky-note corner */}
        <div className="w-8 h-8 relative flex-shrink-0">
          <div className="absolute inset-0 bg-parchment-200 dark:bg-ink-700 rotate-3 rounded-sm shadow-sm" />
          <div className="absolute inset-0 bg-parchment-100 dark:bg-ink-600 rounded-sm shadow-note-card flex items-center justify-center">
            <svg width="14" height="14" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24" className="text-ink-400 dark:text-ink-400">
              <path d="M11 4H4a2 2 0 00-2 2v14a2 2 0 002 2h14a2 2 0 002-2v-7"/>
              <path d="M18.5 2.5a2.121 2.121 0 013 3L12 15l-4 1 1-4 9.5-9.5z"/>
            </svg>
          </div>
        </div>
      </div>

      {/* Textarea with ruled-paper lines effect */}
      <div className="relative">
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            backgroundImage: "repeating-linear-gradient(transparent, transparent 23px, #d4c8b0 24px)",
            backgroundSize: "100% 24px",
            backgroundPositionY: "12px",
            opacity: 0.3,
          }}
          aria-hidden
        />
        {isMounted ? (
          <textarea
            ref={textareaRef}
            value={note}
            onChange={(e) => onNoteChange(e.target.value.slice(0, MAX_CHARS))}
            placeholder="Add notes for this month…"
            maxLength={MAX_CHARS}
            className={clsx(
              "relative w-full bg-transparent resize-none",
              "font-sans text-sm text-ink-800 dark:text-parchment-200",
              "placeholder:text-ink-300 dark:placeholder:text-ink-600",
              "leading-6 outline-none min-h-[80px]",
              "focus:outline-none"
            )}
            style={{ lineHeight: "24px" }}
            aria-label="Monthly notes"
          />
        ) : (
          <div className="min-h-[80px]" />
        )}
      </div>

      {/* Footer: char count + saved indicator */}
      <AnimatePresence>
        {note.length > 0 && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="flex items-center justify-between mt-2"
          >
            <span className="text-[10px] font-sans text-ink-300 dark:text-ink-600">
              Auto-saved
            </span>
            <span className={clsx(
              "text-[10px] font-sans transition-colors",
              charCount > MAX_CHARS * 0.9
                ? "text-burgundy-500"
                : "text-ink-300 dark:text-ink-600"
            )}>
              {charCount}/{MAX_CHARS}
            </span>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
