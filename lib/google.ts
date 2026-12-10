// Server-only Google Calendar client. Talks to the REST API directly with the
// OAuth refresh token from .env.local. Never import this from a client component.

const TOKEN_URL = "https://oauth2.googleapis.com/token";
const API = "https://www.googleapis.com/calendar/v3";

let cached: { token: string; expires: number } | null = null;

async function accessToken(): Promise<string> {
  if (cached && cached.expires > Date.now() + 60_000) return cached.token;
  const r = await fetch(TOKEN_URL, {
    method: "POST",
    headers: { "Content-Type": "application/x-www-form-urlencoded" },
    body: new URLSearchParams({
      client_id: process.env.GOOGLE_CLIENT_ID!,
      client_secret: process.env.GOOGLE_CLIENT_SECRET!,
      refresh_token: process.env.GOOGLE_REFRESH_TOKEN!,
      grant_type: "refresh_token",
    }),
    cache: "no-store",
  });
  const body = await r.json();
  if (!r.ok) throw new Error(`Google token refresh failed: ${body.error ?? r.status} ${body.error_description ?? ""}`.trim());
  cached = { token: body.access_token, expires: Date.now() + body.expires_in * 1000 };
  return cached.token;
}

async function call<T>(path: string, init: RequestInit = {}): Promise<T> {
  const r = await fetch(`${API}${path}`, {
    ...init,
    headers: { Authorization: `Bearer ${await accessToken()}`, "Content-Type": "application/json", ...init.headers },
    cache: "no-store",
  });
  const body = await r.json();
  if (!r.ok) throw new Error(`Google Calendar ${path.split("?")[0]} failed: ${body.error?.message ?? r.status}`);
  return body as T;
}

const calendarId = () => process.env.GOOGLE_CALENDAR_ID!;

export type Busy = { start: string; end: string };

export async function busyBetween(timeMin: Date, timeMax: Date): Promise<Busy[]> {
  const body = await call<{ calendars: Record<string, { busy?: Busy[]; errors?: { reason: string }[] }> }>("/freeBusy", {
    method: "POST",
    body: JSON.stringify({ timeMin: timeMin.toISOString(), timeMax: timeMax.toISOString(), items: [{ id: calendarId() }] }),
  });
  const cal = body.calendars[calendarId()];
  if (cal?.errors?.length) throw new Error(`Google Calendar free/busy error: ${cal.errors.map((e) => e.reason).join(", ")}`);
  return cal?.busy ?? [];
}

export type NewEvent = {
  summary: string;
  description: string;
  start: Date;
  end: Date;
  timezone: string;
  attendees: { email: string; displayName?: string }[];
  requestId: string;
};

export async function createMeetEvent(e: NewEvent) {
  const q = new URLSearchParams({ conferenceDataVersion: "1", sendUpdates: "all" });
  return call<{ id: string; htmlLink: string; hangoutLink?: string }>(`/calendars/${encodeURIComponent(calendarId())}/events?${q}`, {
    method: "POST",
    body: JSON.stringify({
      summary: e.summary,
      description: e.description,
      start: { dateTime: e.start.toISOString(), timeZone: e.timezone },
      end: { dateTime: e.end.toISOString(), timeZone: e.timezone },
      attendees: e.attendees,
      guestsCanModify: false,
      reminders: { useDefault: true },
      conferenceData: { createRequest: { requestId: e.requestId, conferenceSolutionKey: { type: "hangoutsMeet" } } },
    }),
  });
}
