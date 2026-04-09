export interface DateRange {
  start: Date | null;
  end: Date | null;
}

export interface DayCellData {
  date: Date;
  isCurrentMonth: boolean;
  isToday: boolean;
  isWeekend: boolean;
  isHoliday: boolean;
  holidayName?: string;
}

export interface MonthNotes {
  [monthKey: string]: string; // key: "YYYY-MM"
}

export type SelectionState = "idle" | "selecting";

export interface Holiday {
  date: string; // "MM-DD" for repeating, or "YYYY-MM-DD" for one-time
  name: string;
}
