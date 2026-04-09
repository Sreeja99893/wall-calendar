"use client";

import { useState, useEffect, useCallback } from "react";
import { monthKey } from "@/lib/calendarUtils";

const STORAGE_KEY = "wall-calendar-notes";

function loadNotes(): Record<string, string> {
  if (typeof window === "undefined") return {};
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY) ?? "{}");
  } catch {
    return {};
  }
}

export function useNotes(viewDate: Date) {
  const [allNotes, setAllNotes] = useState<Record<string, string>>({});
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    setAllNotes(loadNotes());
    setIsMounted(true);
  }, []);

  const key = monthKey(viewDate);
  const note = allNotes[key] ?? "";

  const setNote = useCallback((value: string) => {
    setAllNotes((prev) => {
      const next = { ...prev, [key]: value };
      try { localStorage.setItem(STORAGE_KEY, JSON.stringify(next)); } catch {}
      return next;
    });
  }, [key]);

  return { note, setNote, isMounted };
}
