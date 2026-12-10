"use client";

import { useState } from "react";
import Hero from "@/components/Hero";
import Services from "@/components/Services";
import Booking from "@/components/Booking";
import { services } from "@/lib/services";

export default function Home() {
  const [service, setService] = useState(services[0].fullName);

  return (
    <main>
      <Hero />
      <Services onDiscuss={(s) => setService(s.fullName)} />
      <Booking service={service} setService={setService} />
      <footer className="mx-auto max-w-6xl border-t border-paper/10 px-5 py-10 text-xs leading-relaxed text-sage">
        <img src="/nuo-logo-horizontal-white.svg" alt="Nuo Labs" width={150} height={27} className="mb-4 h-[27px] w-[150px]" />
        <p className="label mb-2 text-paper">A Collabo Digital company</p>
        <a href="/privacy" className="text-signal underline">Privacy notice</a>
      </footer>
    </main>
  );
}
