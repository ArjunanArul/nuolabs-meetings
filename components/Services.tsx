"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useState } from "react";
import { services, type Service } from "@/lib/services";

const ease = [0.22, 1, 0.36, 1] as const;

export default function Services({ onDiscuss }: { onDiscuss: (s: Service) => void }) {
  const [open, setOpen] = useState<Service | null>(null);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(null);
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <section id="services" className="relative overflow-hidden py-16 md:py-28">
      <div
        aria-hidden
        className="absolute left-10 top-40 h-[420px] w-[420px] rounded-full"
        style={{ background: "radial-gradient(circle, rgba(22,131,77,0.38), rgba(16,19,18,0) 65%)" }}
      />
      <div className="relative mx-auto max-w-6xl px-5">
        <p className="label text-signal">What we do</p>
        <h2 className="mt-2.5 max-w-xl font-display text-[30px] font-semibold leading-[1.1] tracking-[-0.03em] md:text-5xl">
          Four ways we run media with you.
        </h2>

        <div className="mt-6 grid grid-cols-2 gap-3 md:mt-10 md:grid-cols-4 md:gap-4">
          {services.map((s, i) => (
            <motion.button
              key={s.num}
              type="button"
              onClick={() => setOpen(s)}
              aria-label={`Service ${s.num}: ${s.fullName}`}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.5, delay: i * 0.06, ease }}
              whileTap={{ scale: 0.97 }}
              className={`glass flex h-[196px] flex-col justify-between rounded-[18px] p-4 text-left transition-colors hover:border-signal/60 md:h-[240px] md:p-5 ${
                s.num === "01" ? "!border-signal/45" : ""
              }`}
            >
              <span className="flex items-center justify-between">
                <span className="font-mono text-[11px] tracking-[0.14em] text-signal">{s.num}</span>
                <span className="font-mono text-[9px] uppercase tracking-[0.14em] text-sage">{s.tag}</span>
              </span>
              <span className="flex flex-col gap-1.5">
                <span className="text-[17px] font-medium leading-tight md:text-xl">{s.name}</span>
                <span className="text-xs leading-snug text-sage md:text-sm">{s.line}</span>
              </span>
              <span className="flex items-center gap-1.5 text-xs">
                Explore
                <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden><path d="M5 12h14M13 6l6 6-6 6" /></svg>
              </span>
            </motion.button>
          ))}
        </div>

        <div className="mt-6 flex flex-col gap-3.5 md:flex-row md:items-center md:justify-between">
          <p className="text-[13px] leading-normal text-sage">Tap a service to see what we deliver, who it&apos;s for and real work behind it.</p>
          <a href="#book" className="flex h-[52px] items-center justify-between gap-6 rounded-full border border-paper/20 px-5 text-[15px] font-medium transition hover:border-signal">
            Not sure? Book a Live Consultation
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden><path d="M5 12h14M13 6l6 6-6 6" /></svg>
          </a>
        </div>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div className="fixed inset-0 z-50 flex items-end justify-center md:items-center" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
            <button type="button" aria-label="Close" onClick={() => setOpen(null)} className="absolute inset-0 bg-ink/60 backdrop-blur-sm" />
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-label={open.fullName}
              initial={{ y: 60, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: 60, opacity: 0 }}
              transition={{ duration: 0.48, ease }}
              className="relative flex max-h-[calc(100svh-56px)] w-full flex-col gap-[18px] overflow-y-auto rounded-t-3xl border border-b-0 border-signal/35 bg-graphite/95 px-5 pb-7 pt-2.5 backdrop-blur-xl md:max-h-[85vh] md:max-w-xl md:rounded-3xl md:border-b md:p-8"
            >
              <div className="h-1 w-10 self-center rounded bg-paper/25 md:hidden" />
              <div className="flex items-start justify-between gap-3">
                <div className="flex flex-col gap-2">
                  <p className="label text-signal">Service {open.num} · {open.tag}</p>
                  <h3 className="font-display text-[26px] font-semibold leading-[1.15] tracking-[-0.03em] md:text-3xl">{open.fullName}</h3>
                </div>
                <button type="button" onClick={() => setOpen(null)} aria-label="Close" className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-paper/20 transition hover:border-signal">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden><path d="M6 6l12 12M18 6L6 18" /></svg>
                </button>
              </div>
              <p className="text-[15px] leading-relaxed text-sage">{open.desc}</p>

              <div className="flex flex-col gap-2">
                <p className="label flex justify-between text-sage">Problems solved <span className="text-amber">Draft copy</span></p>
                <p className="text-sm leading-relaxed">{open.problems}</p>
              </div>

              <div className="flex flex-col gap-1.5">
                <p className="label text-sage">What Nuo Labs delivers</p>
                <ul>
                  {open.details.map((d, i) => (
                    <li key={d} className="flex items-baseline gap-3 border-b border-paper/5 py-[7px] text-sm">
                      <span className="font-mono text-[10px] text-signal">{String(i + 1).padStart(2, "0")}</span>
                      {d}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="flex flex-col gap-2">
                <p className="label flex justify-between text-sage">Ideal client <span className="text-amber">Draft copy</span></p>
                <p className="text-sm leading-relaxed">{open.ideal}</p>
              </div>

              <div className="flex items-center gap-3 rounded-xl border border-dashed border-paper/20 p-3.5">
                <div className="flex h-11 w-16 shrink-0 items-center justify-center rounded-lg bg-ink">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="#AAB3AD" aria-hidden><path d="M8 5v14l11-7z" /></svg>
                </div>
                <p className="text-[13px] leading-snug text-sage">
                  <span className="text-paper">Project reference</span>
                  <br />
                  {open.reference ?? "[Real project to be supplied by the team]"}
                </p>
              </div>

              <button
                type="button"
                onClick={() => {
                  onDiscuss(open);
                  setOpen(null);
                  setTimeout(() => document.getElementById("book")?.scrollIntoView({ behavior: "smooth" }), 60);
                }}
                className="flex h-[52px] shrink-0 items-center justify-between rounded-full bg-emerald px-5 text-[15px] font-semibold text-white transition hover:brightness-110"
              >
                Discuss This Service
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden><path d="M5 12h14M13 6l6 6-6 6" /></svg>
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
