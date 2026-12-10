"use client";

import { useEffect, useRef } from "react";
import { CAL_BRAND, CAL_LINK } from "@/lib/cal";

type CalApi = ((...args: unknown[]) => void) & { ns?: Record<string, (...args: unknown[]) => void> };
declare global {
  interface Window {
    Cal?: CalApi;
  }
}

const NS = "nuo";

// Cal.com's official loader: queues calls until embed.js has loaded.
function loadCal(): CalApi {
  if (window.Cal) return window.Cal;
  /* eslint-disable */
  (function (C: any, A: string, L: string) {
    const p = (a: any, ar: any) => a.q.push(ar);
    const d = C.document;
    C.Cal =
      C.Cal ||
      function () {
        const cal = C.Cal;
        const ar = arguments;
        if (!cal.loaded) {
          cal.ns = {};
          cal.q = cal.q || [];
          d.head.appendChild(d.createElement("script")).src = A;
          cal.loaded = true;
        }
        if (ar[0] === L) {
          const api: any = function () {
            p(api, arguments);
          };
          const namespace = ar[1];
          api.q = api.q || [];
          if (typeof namespace === "string") {
            cal.ns[namespace] = cal.ns[namespace] || api;
            p(cal.ns[namespace], ar);
            p(cal, ["initNamespace", namespace]);
          } else p(cal, ar);
          return;
        }
        p(cal, ar);
      };
  })(window, "https://app.cal.com/embed/embed.js", "init");
  /* eslint-enable */
  return window.Cal!;
}

export default function Booking({ service }: { service: string }) {
  const box = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!CAL_LINK || !box.current) return;
    const Cal = loadCal();
    Cal("init", NS, { origin: "https://cal.com" });
    const api = Cal.ns![NS];
    box.current.innerHTML = "";
    api("inline", {
      elementOrSelector: box.current,
      calLink: CAL_LINK,
      layout: "month_view",
      config: { theme: "dark", layout: "month_view", notes: `Interested in: ${service}` },
    });
    api("ui", {
      theme: "dark",
      hideEventTypeDetails: false,
      layout: "month_view",
      cssVarsPerTheme: { dark: { "cal-brand": CAL_BRAND } },
    });
  }, [service]);

  return (
    <section id="book" className="relative overflow-hidden py-16 md:py-28">
      <div
        aria-hidden
        className="absolute -left-32 -top-36 h-[460px] w-[460px] rounded-full"
        style={{ background: "radial-gradient(circle, rgba(22,131,77,0.38), rgba(16,19,18,0) 65%)" }}
      />
      <div className="relative mx-auto flex max-w-6xl flex-col gap-8 px-5 md:gap-12">
        <div className="flex max-w-2xl flex-col gap-3">
          <p className="label text-signal">Book a live consultation</p>
          <h2 className="font-display text-[32px] font-semibold leading-[1.08] tracking-[-0.03em] md:text-5xl">Let&apos;s build your media system.</h2>
          <p className="text-[15px] leading-relaxed text-sage md:text-lg">
            Have a media challenge, a growth idea or a team you want to scale? Pick a time that suits you.
          </p>
          <p className="label mt-2 text-sage">
            20 min · Google Meet · Discussing: <span className="text-paper">{service}</span>
          </p>
        </div>

        <div className="glass overflow-hidden rounded-[20px] p-2 md:p-4">
          {CAL_LINK ? (
            <div ref={box} className="min-h-[560px] w-full" />
          ) : (
            <div role="status" className="m-2 flex gap-3 rounded-xl border border-amber/40 bg-amber/10 p-4">
              <span className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-amber" />
              <p className="text-[14px] leading-normal">
                <span className="font-medium">Online booking is being set up.</span>{" "}
                <span className="text-sage">No slots can be booked here yet.</span>
              </p>
            </div>
          )}
        </div>

        <p className="text-center text-xs text-sage">
          No login needed · Invite and Meet link arrive by email once booked ·{" "}
          <a href="/privacy" target="_blank" className="text-signal underline">
            Privacy notice
          </a>
        </p>
      </div>
    </section>
  );
}
