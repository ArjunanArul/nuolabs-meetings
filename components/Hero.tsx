"use client";

import { motion } from "framer-motion";
import { services } from "@/lib/services";

const ease = [0.22, 1, 0.36, 1] as const;

export default function Hero() {
  return (
    <section className="relative flex min-h-[100svh] flex-col overflow-hidden">
      <div aria-hidden className="lab-grid absolute inset-0" />
      <div
        aria-hidden
        className="drift absolute -right-40 top-40 h-[520px] w-[520px] rounded-full md:right-10 md:h-[720px] md:w-[720px]"
        style={{ background: "radial-gradient(circle, rgba(22,131,77,0.42), rgba(16,19,18,0) 65%)" }}
      />
      <div
        aria-hidden
        className="scan absolute inset-x-0 h-px"
        style={{ background: "linear-gradient(90deg, rgba(76,195,138,0), rgba(76,195,138,0.55), rgba(76,195,138,0))" }}
      />
      {/* Official 3D glass mark — logo pack 08, recommended for hero visuals */}
      <img
        src="/nuo-glass-hero.webp"
        alt=""
        aria-hidden
        width={1600}
        height={653}
        className="pointer-events-none absolute inset-x-0 top-20 w-full select-none mix-blend-lighten md:left-auto md:right-0 md:top-28 md:w-[52%]"
        style={{
          maskImage: "radial-gradient(ellipse 85% 72% at 50% 50%, #000 62%, transparent 100%)",
          WebkitMaskImage: "radial-gradient(ellipse 85% 72% at 50% 50%, #000 62%, transparent 100%)",
        }}
      />

      <nav className="relative mx-auto flex h-16 w-full max-w-6xl items-center justify-between border-b border-paper/10 px-5">
        <img src="/nuo-logo-horizontal-white.svg" alt="Nuo Labs" width={150} height={27} className="h-[27px] w-[150px]" />
        <a href="#book" className="flex h-11 items-center rounded-full border border-paper/20 px-4 text-sm transition hover:border-signal hover:text-signal">
          Book a call
        </a>
      </nav>

      <div className="relative mx-auto flex w-full max-w-6xl flex-1 flex-col justify-end gap-[22px] px-5 pb-7 md:justify-center md:pb-16">
        <motion.p initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, ease }} className="label text-signal">
          Collabo Connect 2026 · A Collabo Digital company
        </motion.p>
        <motion.h1
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.08, ease }}
          className="max-w-3xl font-display text-[40px] font-semibold leading-[1.05] tracking-[-0.03em] md:text-7xl"
        >
          Media is not just content. It&apos;s <span className="text-signal">infrastructure.</span>
        </motion.h1>
        <motion.p
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.16, ease }}
          className="max-w-xl text-[17px] leading-relaxed text-sage md:text-xl"
        >
          We help technology companies build, operate and scale their media capabilities.
        </motion.p>
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.24, ease }}
          className="flex flex-col gap-3 pt-1 md:flex-row"
        >
          <a href="#services" className="flex h-[54px] items-center justify-between gap-6 rounded-full bg-emerald px-[22px] text-base font-semibold text-white transition hover:brightness-110">
            Explore Our Services
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden><path d="M12 5v14M6 13l6 6 6-6" /></svg>
          </a>
          <a href="#book" className="glass flex h-[54px] items-center justify-between gap-6 rounded-full px-[22px] text-base font-medium transition hover:border-signal">
            Book a Live Consultation
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden><rect x="4" y="5" width="16" height="15" rx="2" /><path d="M4 10h16M9 3v4M15 3v4" /></svg>
          </a>
        </motion.div>
        <div className="mt-1.5 grid grid-cols-2 gap-px overflow-hidden rounded-[14px] border border-paper/10 bg-paper/10 md:max-w-3xl md:grid-cols-4">
          {services.map((s) => (
            <a key={s.num} href="#services" className="bg-ink px-3.5 py-3 text-[13px] leading-snug transition hover:bg-graphite">
              <span className="block font-mono text-[10px] text-signal">{s.num}</span>
              {s.name}
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
