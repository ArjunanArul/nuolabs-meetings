import { NextResponse, type NextRequest } from "next/server";
import { REQUIRED_GOOGLE_ENV, missingEnv } from "@/lib/config";
import { openSlots } from "@/lib/slots";

// Live free slots from Google Calendar. Never invents slots: if the calendar
// can't be reached, it says so and lists none.
export async function GET(req: NextRequest) {
  const missing = missingEnv(REQUIRED_GOOGLE_ENV);
  if (missing.length > 0) {
    return NextResponse.json(
      {
        configured: false,
        message:
          "We can’t show real availability right now, so no slots are listed and no meeting will be created. Leave your details and the team will confirm a time with you.",
        missing,
      },
      { status: 503 },
    );
  }

  const date = req.nextUrl.searchParams.get("date");
  if (!date) return NextResponse.json({ configured: true, slots: [] });

  try {
    return NextResponse.json({ configured: true, date, slots: await openSlots(date) });
  } catch (err) {
    console.error(err);
    return NextResponse.json({ message: "Couldn’t read the calendar just now. Please try again in a minute." }, { status: 502 });
  }
}
