"use client";

import { useEffect, useState } from "react";
import { services } from "@/lib/services";

type Availability =
  | { state: "loading" }
  | { state: "not_configured"; message: string }
  | { state: "ready"; slots: string[] }
  | { state: "error"; message: string };

const GENERAL = "General Discussion";

export default function Booking({ service, setService }: { service: string; setService: (s: string) => void }) {
  const [date, setDate] = useState("");
  const [slot, setSlot] = useState<string | null>(null);
  const [avail, setAvail] = useState<Availability>({ state: "loading" });
  const [submitting, setSubmitting] = useState(false);
  const [result, setResult] = useState<{ ok: boolean; message: string } | null>(null);

  useEffect(() => {
    setSlot(null);
    const q = date ? `?date=${encodeURIComponent(date)}` : "";
    fetch(`/api/availability${q}`)
      .then(async (r) => {
        const body = await r.json();
        if (r.status === 503) setAvail({ state: "not_configured", message: body.message });
        else if (!r.ok) setAvail({ state: "error", message: body.message ?? "Couldn’t load availability." });
        else setAvail({ state: "ready", slots: body.slots ?? [] });
      })
      .catch(() => setAvail({ state: "error", message: "Couldn’t reach the booking service." }));
  }, [date]);

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (submitting) return;
    setSubmitting(true);
    setResult(null);
    const data = Object.fromEntries(new FormData(e.currentTarget).entries());
    try {
      const r = await fetch("/api/booking", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...data, slot, source: "collabo-connect-2026" }),
      });
      const body = await r.json();
      setResult({ ok: r.ok, message: body.message });
    } catch {
      setResult({ ok: false, message: "Couldn’t reach the booking service. Nothing was booked." });
    } finally {
      setSubmitting(false);
    }
  }

  const live = avail.state === "ready";

  return (
    <section id="book" className="relative overflow-hidden py-16 md:py-28">
      <div
        aria-hidden
        className="absolute -left-32 -top-36 h-[460px] w-[460px] rounded-full"
        style={{ background: "radial-gradient(circle, rgba(22,131,77,0.38), rgba(16,19,18,0) 65%)" }}
      />
      <div className="relative mx-auto grid max-w-6xl gap-6 px-5 md:grid-cols-[1fr_minmax(0,520px)] md:gap-16">
        <div className="flex flex-col gap-3">
          <p className="label text-signal">Book a live consultation</p>
          <h2 className="font-display text-[32px] font-semibold leading-[1.08] tracking-[-0.03em] md:text-5xl">Let&apos;s build your media system.</h2>
          <p className="text-[15px] leading-relaxed text-sage md:text-lg">
            Have a media challenge, a growth idea or a team you want to scale? Let&apos;s discuss it.
          </p>
          <p className="label mt-2 text-sage">20 min · Google Meet · Asia/Kolkata</p>
        </div>

        <form onSubmit={onSubmit} className="glass flex flex-col gap-3.5 rounded-[20px] px-[18px] py-5 md:p-7">
          <Field label="Full name"><input name="name" required autoComplete="name" className="field" /></Field>
          <div className="grid grid-cols-2 gap-2.5">
            <Field label="Company"><input name="company" required autoComplete="organization" className="field" /></Field>
            <Field label="Designation"><input name="designation" autoComplete="organization-title" className="field" /></Field>
          </div>
          <Field label="Work email"><input name="email" type="email" required autoComplete="email" className="field" /></Field>
          <Field label="Phone number"><input name="phone" type="tel" autoComplete="tel" placeholder="+91" className="field" /></Field>
          <Field label="Interested service">
            <select name="service" value={service} onChange={(e) => setService(e.target.value)} className="field">
              {services.map((s) => (
                <option key={s.num}>{s.fullName}</option>
              ))}
              <option>{GENERAL}</option>
            </select>
          </Field>
          <Field label="Meeting purpose"><textarea name="purpose" rows={3} className="field !h-[84px] resize-none pt-3" /></Field>
          <Field label="Preferred date">
            <input name="date" type="date" min={today()} value={date} onChange={(e) => setDate(e.target.value)} className="field" />
          </Field>

          <div className="flex flex-col gap-2.5">
            <div className="flex justify-between text-[13px] text-sage">
              <span>Available time slot</span>
              <span className="font-mono text-[11px]">ASIA/KOLKATA · IST</span>
            </div>
            {avail.state === "loading" && <p className="text-[13px] text-sage">Checking live availability…</p>}
            {(avail.state === "not_configured" || avail.state === "error") && (
              <div role="status" className="flex gap-3 rounded-xl border border-amber/40 bg-amber/10 p-3.5">
                <span className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-amber" />
                <p className="text-[13px] leading-normal">
                  <span className="font-medium">Live booking isn&apos;t connected yet.</span>{" "}
                  <span className="text-sage">{avail.message}</span>
                </p>
              </div>
            )}
            {live && avail.slots.length === 0 && <p className="text-[13px] text-sage">{date ? "No open slots that day. Try another date." : "Pick a date to see open slots."}</p>}
            {live && avail.slots.length > 0 && (
              <div className="grid grid-cols-3 gap-2">
                {avail.slots.map((t) => (
                  <button
                    key={t}
                    type="button"
                    aria-pressed={slot === t}
                    onClick={() => setSlot(t)}
                    className={`h-11 rounded-[10px] border font-mono text-[13px] transition ${slot === t ? "border-signal bg-moss" : "border-paper/15 bg-ink hover:border-paper/40"}`}
                  >
                    {t}
                  </button>
                ))}
              </div>
            )}
          </div>

          <label className="flex items-start gap-2.5 pt-1 text-xs leading-normal text-sage">
            <input name="consent" type="checkbox" required className="mt-0.5 h-5 w-5 shrink-0 accent-emerald" />
            <span>
              I agree to Nuo Labs storing these details to arrange this conversation. <a href="/privacy" target="_blank" className="text-signal underline">Privacy notice</a>
            </span>
          </label>

          <button
            type="submit"
            disabled={submitting || (live && !slot)}
            className="h-[54px] rounded-full bg-emerald text-base font-semibold text-white transition hover:brightness-110 disabled:opacity-50"
          >
            {submitting ? "Sending…" : live ? "Book a Live Consultation" : "Send my details"}
          </button>

          {result && (
            <p role="status" className={`rounded-xl border p-3.5 text-[13px] leading-normal ${result.ok ? "border-signal/40 bg-signal/10" : "border-amber/40 bg-amber/10"}`}>
              {result.message}
            </p>
          )}
          <p className="text-center text-xs text-sage">No login needed · Invite and Meet link arrive by email once booked</p>
        </form>
      </div>
    </section>
  );
}

// Today's date in IST as YYYY-MM-DD, for the date picker's lower bound.
function today() {
  return new Date(Date.now() + 330 * 60_000).toISOString().slice(0, 10);
}

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <label className="flex flex-col gap-[7px] text-[13px] text-sage">
      {label}
      {children}
    </label>
  );
}
