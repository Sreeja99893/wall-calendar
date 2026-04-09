// Public holidays (MM-DD format = repeating yearly)
export const HOLIDAYS: Record<string, string> = {
  "01-01": "New Year's Day",
  "01-15": "MLK Day",        // approximate
  "02-14": "Valentine's Day",
  "03-17": "St. Patrick's Day",
  "04-22": "Earth Day",
  "05-27": "Memorial Day",   // approximate
  "06-19": "Juneteenth",
  "07-04": "Independence Day",
  "09-02": "Labor Day",      // approximate
  "10-31": "Halloween",
  "11-11": "Veterans Day",
  "11-28": "Thanksgiving",   // approximate
  "12-24": "Christmas Eve",
  "12-25": "Christmas Day",
  "12-31": "New Year's Eve",
};

export function getHolidayName(date: Date): string | undefined {
  const key = `${String(date.getMonth() + 1).padStart(2, "0")}-${String(date.getDate()).padStart(2, "0")}`;
  return HOLIDAYS[key];
}
