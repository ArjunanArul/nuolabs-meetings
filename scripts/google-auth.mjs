// One-time helper: signs in to Google and prints a GOOGLE_REFRESH_TOKEN for .env.local.
// Usage: put GOOGLE_CLIENT_ID and GOOGLE_CLIENT_SECRET in .env.local, then run
//   npm run google:auth
// and open the link it prints. Needs an OAuth client of type "Desktop app".
import { createServer } from "node:http";
import { readFileSync } from "node:fs";

const env = Object.fromEntries(
  readFileSync(new URL("../.env.local", import.meta.url), "utf8")
    .split(/\r?\n/)
    .map((l) => l.match(/^\s*([A-Z0-9_]+)\s*=\s*(.*)\s*$/))
    .filter(Boolean)
    .map((m) => [m[1], m[2].replace(/^["']|["']$/g, "")]),
);

const { GOOGLE_CLIENT_ID: id, GOOGLE_CLIENT_SECRET: secret } = env;
if (!id || !secret) {
  console.error("Add GOOGLE_CLIENT_ID and GOOGLE_CLIENT_SECRET to .env.local first.");
  process.exit(1);
}

const PORT = 53682;
// "localhost" works for both Desktop and Web application clients.
// For a Web application client, add this exact URI under Authorized redirect URIs.
const redirect = `http://localhost:${PORT}/callback`;
const scopes = [
  "https://www.googleapis.com/auth/calendar.events",
  "https://www.googleapis.com/auth/calendar.freebusy",
];

const url =
  "https://accounts.google.com/o/oauth2/v2/auth?" +
  new URLSearchParams({
    client_id: id,
    redirect_uri: redirect,
    response_type: "code",
    scope: scopes.join(" "),
    access_type: "offline",
    prompt: "consent",
  });

const server = createServer(async (req, res) => {
  const u = new URL(req.url, redirect);
  if (u.pathname !== "/callback") return res.writeHead(404).end();
  const code = u.searchParams.get("code");
  if (!code) {
    res.end(`Sign-in failed: ${u.searchParams.get("error") ?? "no code"}`);
    return server.close();
  }
  const r = await fetch("https://oauth2.googleapis.com/token", {
    method: "POST",
    headers: { "Content-Type": "application/x-www-form-urlencoded" },
    body: new URLSearchParams({ code, client_id: id, client_secret: secret, redirect_uri: redirect, grant_type: "authorization_code" }),
  });
  const body = await r.json();
  if (!body.refresh_token) {
    res.end("No refresh token came back. See the terminal.");
    console.error("Token exchange failed:", body);
  } else {
    res.end("Done. Go back to the terminal and copy the token into .env.local. You can close this tab.");
    console.log("\nAdd this line to .env.local, then restart `npm run dev`:\n");
    console.log(`GOOGLE_REFRESH_TOKEN=${body.refresh_token}\n`);
  }
  server.close();
});

// The browser may resolve localhost to IPv4 or IPv6, so listen on both loopbacks.
const v6 = createServer((req, res) => server.emit("request", req, res));
v6.on("error", () => {});
v6.listen(PORT, "::1");
server.on("close", () => v6.close());
server.listen(PORT, "127.0.0.1", () => {
  console.log("Open this link, sign in with the Google account that owns the booking calendar, and allow access:\n");
  console.log(url + "\n");
});
