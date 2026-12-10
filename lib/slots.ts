// Turns Google Calendar free/busy into bookable slots. Server-only.
import { bookingConfig } from "@/lib/config";
import { busyBetween, type Busy } from "@/lib/google";

// Asia/Kolkata has no daylight saving, so a fixed offset is exact.
const OFFSET = "+05:30";
const DATE = /^\d{4}-\d{2}-\d{2}$/;
const TIME = /^\d{2}:\d{2}$/;

export function istDate(date: string, time: string): Date | null {
  if (!DATE.test(date) || !TIME.test(time)) return null;
  const d = new Date(`${date}T${time}:00${OFFSET}`);
  return Number.isNaN(d.getTime()) ? null : d;
}

const minutes = (hhmm: string) => Number(hhmm.slice(0, 2)) * 60 + Number(hhmm.slice(3, 5));
const label = (m: number) => `${String(Math.floor(m / 60)).padStart(2, "0")}:${String(m % 60).padStart(2, "0")}`;

/** Every slot start on that day by the booking rules, before checking the calendar. */
export function candidateSlots(date: string): string[] {
  const day = istDate(date, "12:00");
  if (!day) return [];
  const { workdays, dayStart, dayEnd, durationMinutes, bufferMinutes, minNoticeMinutes, maxDaysAhead } = bookingConfig;
  // Weekday in IST (noon IST is the same calendar day in UTC).
  if (!workdays.includes(day.getUTCDay())) return [];
  const now = Date.now();
  if (day.getTime() - now > (maxDaysAhead + 1) * 86_400_000) return [];

  const out: string[] = [];
  const step = durationMinutes + bufferMinutes;
  for (let m = minutes(dayStart); m + durationMinutes <= minutes(dayEnd); m += step) {
    const start = istDate(date, label(m))!;
    if (start.getTime() >= now + minNoticeMinutes * 60_000) out.push(label(m));
  }
  return out;
}

function clashes(start: Date, busy: Busy[]) {
  const { durationMinutes, bufferMinutes } = bookingConfig;
  const a = start.getTime() - bufferMinutes * 60_000;
  const b = start.getTime() + (durationMinutes + bufferMinutes) * 60_000;
  return busy.some((x) => new Date(x.start).getTime() < b && new Date(x.end).getTime() > a);
}

/** Open slots on that day, checked against the live calendar. */
export async function openSlots(date: string): Promise<string[]> {
  const candidates = candidateSlots(date);
  if (candidates.length === 0) return [];
  const busy = await busyBetween(istDate(date, "00:00")!, istDate(date, "23:59")!);
  return candidates.filter((t) => !clashes(istDate(date, t)!, busy));
}

/** Re-checks one slot right before booking, so two visitors can't take the same time. */
export async function isOpen(date: string, time: string): Promise<boolean> {
  if (!candidateSlots(date).includes(time)) return false;
  const start = istDate(date, time)!;
  const { durationMinutes, bufferMinutes } = bookingConfig;
  const pad = (durationMinutes + bufferMinutes) * 60_000;
  const busy = await busyBetween(new Date(start.getTime() - pad), new Date(start.getTime() + pad));
  return !clashes(start, busy);
}
