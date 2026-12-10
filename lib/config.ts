// Server-only configuration. Never import this from a client component.

export const REQUIRED_GOOGLE_ENV = [
  "GOOGLE_CLIENT_ID",
  "GOOGLE_CLIENT_SECRET",
  "GOOGLE_REFRESH_TOKEN",
  "GOOGLE_CALENDAR_ID",
] as const;

export const REQUIRED_DB_ENV = ["SUPABASE_URL", "SUPABASE_SERVICE_ROLE_KEY"] as const;

export function missingEnv(keys: readonly string[]) {
  return keys.filter((k) => !process.env[k]);
}

const num = (v: string | undefined, fallback: number) => (v && Number.isFinite(Number(v)) ? Number(v) : fallback);

export const bookingConfig = {
  timezone: "Asia/Kolkata",
  durationMinutes: num(process.env.MEETING_DURATION_MINUTES, 20),
  bufferMinutes: num(process.env.MEETING_BUFFER_MINUTES, 10),
  // Bookable hours in IST, HH:MM
  dayStart: process.env.BOOKING_DAY_START ?? "10:00",
  dayEnd: process.env.BOOKING_DAY_END ?? "18:00",
  // 0 = Sunday … 6 = Saturday
  workdays: (process.env.BOOKING_WORKDAYS ?? "1,2,3,4,5").split(",").map(Number),
  minNoticeMinutes: num(process.env.BOOKING_MIN_NOTICE_MINUTES, 120),
  maxDaysAhead: num(process.env.BOOKING_MAX_DAYS_AHEAD, 60),
  internalParticipants: (process.env.INTERNAL_PARTICIPANTS ?? "")
    .split(",")
    .map((s) => s.trim())
    .filter(Boolean),
  defaultSource: "collabo-connect-2026",
};
