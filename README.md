# Nuo Labs — Interactive Digital Showroom

The Collabo Connect 2026 site: hero, the 2×2 glass service tiles with detail panels, a Cal.com booking widget and a privacy notice.

## Run it locally

Needs Node.js 20 or newer.

```
npm install
npm run dev
```

Then open http://localhost:3000. To try it on your phone, connect it to the same Wi-Fi and open `http://<your-computer's-IP>:3000`.

## Booking (Cal.com)

Meetings are booked through Cal.com, which handles free times, the Google Meet link and confirmation emails. No keys or environment variables are needed.

1. Make a free account at cal.com, connect Google Calendar and set Google Meet as the event location.
2. Set up a 20-minute event and copy its link, e.g. `cal.com/nuolabs/consultation`.
3. Put the part after `cal.com/` in `CAL_LINK` in `lib/cal.ts`, then redeploy.

Until `CAL_LINK` is set, the booking section says online booking is being set up. "Discuss This Service" pre-fills the chosen service in the booking notes.

## Still to do

- Placeholders: project references and the "Problems solved" / "Ideal client" copy (marked DRAFT).
