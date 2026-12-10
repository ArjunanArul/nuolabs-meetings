import { NextResponse } from "next/server";
import { REQUIRED_GOOGLE_ENV, bookingConfig, missingEnv } from "@/lib/config";
import { createMeetEvent } from "@/lib/google";
import { istDate, isOpen } from "@/lib/slots";

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const MAX = 1000;

export async function POST(req: Request) {
  let body: Record<string, unknown>;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ message: "Invalid request." }, { status: 400 });
  }

  const str = (k: string) => (typeof body[k] === "string" ? (body[k] as string).trim().slice(0, MAX) : "");
  const errors: string[] = [];
  if (!str("name")) errors.push("full name");
  if (!str("company")) errors.push("company");
  if (!EMAIL.test(str("email"))) errors.push("a valid work email");
  if (body.consent !== "on") errors.push("consent");
  if (errors.length) {
    return NextResponse.json({ message: `Please add ${errors.join(", ")}.` }, { status: 400 });
  }

  const missing = missingEnv(REQUIRED_GOOGLE_ENV);
  if (missing.length) {
    return NextResponse.json(
      {
        ok: false,
        message:
          "Your details were checked but not sent: calendar booking isn’t connected on this preview yet. No meeting has been booked.",
        missing,
      },
      { status: 503 },
    );
  }

  const date = str("date");
  const time = str("slot");
  const start = istDate(date, time);
  if (!start) {
    return NextResponse.json({ message: "Please pick a date and an available time slot." }, { status: 400 });
  }

  try {
    if (!(await isOpen(date, time))) {
      return NextResponse.json(
        { ok: false, message: "That slot was just taken or is no longer available. Please pick another time." },
        { status: 409 },
      );
    }

    const end = new Date(start.getTime() + bookingConfig.durationMinutes * 60_000);
    const name = str("name");
    const email = str("email");
    const service = str("service") || "General Discussion";
    const lines = [
      `Name: ${name}`,
      `Company: ${str("company")}`,
      str("designation") && `Designation: ${str("designation")}`,
      `Email: ${email}`,
      str("phone") && `Phone: ${str("phone")}`,
      `Service: ${service}`,
      str("purpose") && `\nPurpose:\n${str("purpose")}`,
      `\nSource: ${str("source") || bookingConfig.defaultSource}`,
    ].filter(Boolean);

    const event = await createMeetEvent({
      summary: `Nuo Labs × ${str("company")} — ${service}`,
      description: lines.join("\n"),
      start,
      end,
      timezone: bookingConfig.timezone,
      attendees: [{ email, displayName: name }, ...bookingConfig.internalParticipants.map((e) => ({ email: e }))],
      requestId: crypto.randomUUID(),
    });

    return NextResponse.json({
      ok: true,
      message: `Booked for ${date} at ${time} IST. A Google Calendar invite with the Meet link is on its way to ${email}.`,
      meetLink: event.hangoutLink ?? null,
    });
  } catch (err) {
    console.error(err);
    return NextResponse.json(
      { ok: false, message: "Couldn’t create the meeting just now. Nothing was booked — please try again in a minute." },
      { status: 502 },
    );
  }
}
