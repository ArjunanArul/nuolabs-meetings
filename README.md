# Nuo Labs — Interactive Digital Showroom

Stage 2 prototype of the Collabo Connect 2026 site: hero, the 2×2 glass service tiles with detail panels, and the booking form.

## Run it locally

Needs Node.js 20 or newer.

```
npm install
npm run dev
```

Then open http://localhost:3000. To try it on your phone, connect it to the same Wi-Fi and open `http://<your-computer's-IP>:3000`.

## What works and what doesn't yet

- Works: layout, animations, service tiles and panels, "Discuss This Service" pre-selecting the service in the form, form validation on the server.
- Google Calendar: once the keys below are set, the form shows real free slots, and booking creates a calendar event with a Meet link and emails the invite. Without the keys it says so and never shows fake slots or claims a booking.
- Not connected yet: saving leads to Supabase. Booking details live only in the calendar event.
- Placeholders: project references, privacy notice, and the "Problems solved" / "Ideal client" copy (marked DRAFT).

## Configuration

Copy `.env.example` to `.env.local` and fill it in.

### Connect Google Calendar

1. In [Google Cloud Console](https://console.cloud.google.com/), create or pick a project and enable the **Google Calendar API**.
2. Set up the **OAuth consent screen**. On a Google Workspace account choose **Internal**. If it must be **External**, publish it (**In production**): in Testing mode the refresh token stops working after 7 days.
3. Under **Credentials**, create an **OAuth client ID** of type **Desktop app**. Put its ID and secret in `.env.local` as `GOOGLE_CLIENT_ID` and `GOOGLE_CLIENT_SECRET`.
4. Run `npm run google:auth`, open the link, sign in with the account that owns the booking calendar and allow access. Copy the printed `GOOGLE_REFRESH_TOKEN=…` line into `.env.local`.
5. Set `GOOGLE_CALENDAR_ID` (the owner's email, or `primary`) and, optionally, `INTERNAL_PARTICIPANTS`.
6. Restart `npm run dev`.

Default slots: 20 minutes, 10:00–18:00 IST, Monday to Friday, at least 2 hours ahead, 10 minutes clear of other events. Change them with the `MEETING_*` and `BOOKING_*` values.
