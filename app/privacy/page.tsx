import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Privacy notice — Nuo Labs",
  description: "What Nuo Labs collects when you book a consultation, why, and how to have it deleted.",
};

const CONTACT = "arjunanofficial@gmail.com";
const UPDATED = "10 December 2026";

export default function Privacy() {
  return (
    <main className="mx-auto max-w-3xl px-5 py-12 md:py-20">
      <Link href="/" aria-label="Nuo Labs home">
        <img src="/nuo-logo-horizontal-white.svg" alt="Nuo Labs" width={150} height={27} className="h-[27px] w-[150px]" />
      </Link>

      <p className="label mt-12 text-signal">Privacy notice</p>
      <h1 className="mt-3 font-display text-[32px] font-semibold leading-[1.08] tracking-[-0.03em] md:text-5xl">
        How we handle your booking details
      </h1>
      <p className="mt-4 text-[13px] text-sage">Last updated {UPDATED}</p>

      <div className="mt-10 flex flex-col gap-9 text-[15px] leading-relaxed text-sage md:text-base [&_h2]:mb-3 [&_h2]:font-display [&_h2]:text-xl [&_h2]:font-semibold [&_h2]:text-paper [&_li]:ml-5 [&_li]:list-disc [&_strong]:font-medium [&_strong]:text-paper">
        <section>
          <h2>Who we are</h2>
          <p>
            Nuo Labs is a Collabo Digital company. This notice covers this website and the consultation booking form on it.
          </p>
        </section>

        <section>
          <h2>What we collect</h2>
          <p>When you book a consultation, we collect what you type into the form:</p>
          <ul className="mt-3 flex flex-col gap-1.5">
            <li>your name, company and (if you add them) designation and phone number</li>
            <li>your work email address</li>
            <li>the service you&apos;re interested in and the purpose of the meeting</li>
            <li>the date and time you pick</li>
          </ul>
          <p className="mt-3">
            We don&apos;t ask you to sign in, and we don&apos;t use advertising or tracking cookies on this site.
          </p>
        </section>

        <section>
          <h2>Why we use it</h2>
          <p>
            Only to arrange and hold the conversation you asked for, and to follow up with you about it. We don&apos;t sell your
            details or use them for unrelated marketing.
          </p>
        </section>

        <section>
          <h2>Where it goes</h2>
          <ul className="flex flex-col gap-1.5">
            <li>
              <strong>Google Calendar and Google Meet.</strong> Your booking is saved as an event in the Nuo Labs calendar with a
              Meet link, and Google emails the invitation to you and to the Nuo Labs team members joining the call.
            </li>
            <li>
              <strong>Vercel</strong>, which hosts this website and processes the form when you send it.
            </li>
          </ul>
          <p className="mt-3">
            To show open times, the site checks when the Nuo Labs calendar is busy. It only reads and adds events on Nuo Labs&apos;
            own calendar, never on yours, and it never accesses your Google account.
          </p>
        </section>

        <section>
          <h2>How long we keep it</h2>
          <p>
            Booking details stay in our calendar for as long as we need them to hold and follow up on the conversation. You can
            ask us to delete them at any time.
          </p>
        </section>

        <section>
          <h2>Your choices</h2>
          <p>
            You can ask to see, correct or delete the details you gave us, or cancel your meeting, by writing to{" "}
            <a href={`mailto:${CONTACT}`} className="text-signal underline">
              {CONTACT}
            </a>. You can also decline the calendar invitation to cancel.
          </p>
        </section>

        <section>
          <h2>Changes</h2>
          <p>If we change how we handle your details, we&apos;ll update this page and the date at the top.</p>
        </section>
      </div>

      <Link href="/#book" className="label mt-14 inline-block text-signal underline">
        ← Back to booking
      </Link>
    </main>
  );
}
