// Pulls the next 150 days of Court Reserve events into events.json (no personal data kept).
// Env: CR_USER, CR_PASS (Court Reserve API credentials), CR_BASE (default https://api.courtreserve.com)
// ACADEMY_ONLY (default "1"): keep only events carrying the Court Reserve event tag named ACADEMY_TAG (default "Academy").
//   Set ACADEMY_ONLY=0 to include every event (useful until the Academy events are tagged).
import { writeFileSync } from "node:fs";
const BASE = process.env.CR_BASE || "https://api.courtreserve.com";
const auth = "Basic " + Buffer.from(`${process.env.CR_USER}:${process.env.CR_PASS}`).toString("base64");
const ONLY = process.env.ACADEMY_ONLY !== "0", TAG = new RegExp(process.env.ACADEMY_TAG || "academy", "i");
const iso = d => d.toISOString().slice(0, 10);
const type = e => {
  const n = e.EventName.toLowerCase(), c = e.EventCategoryName;
  if (n.includes("camp")) return "camp";
  if (n.includes("junior")) return "junior";
  if (/week \d+ adult program/.test(n)) return "pathway";
  if (c === "Program" || /assessment|series|skill rating/.test(n)) return "pathway";
  if (c === "Round Robin" || n.includes("round robin")) return "rr";
  if (c === "League" || c === "Tournaments" || n.includes("dink and drinks")) return "event";
  return "clinic";
};
const sleep = ms => new Promise(r => setTimeout(r, ms));
async function get(url, label) {             // retry 429/5xx with growing waits
  for (let n = 0; n < 6; n++) {
    const res = await fetch(url, { headers: { Authorization: auth } });
    if (res.ok) return res;
    if (res.status !== 429 && res.status < 500) throw new Error(`Court Reserve ${res.status} on ${label}`);
    const wait = (Number(res.headers.get("retry-after")) || 0) * 1000 || 5000 * (n + 1);
    console.log(`${res.status} on ${label}, waiting ${wait}ms`);
    await sleep(wait);
  }
  throw new Error(`Court Reserve kept refusing ${label}`);
}
const seen = new Map();
const start = new Date();
for (let i = 0; i < 150; i++) {            // one day per call: responses are size-capped
  const a = new Date(start); a.setDate(a.getDate() + i);
  const b = new Date(a); b.setDate(b.getDate() + 1);
  const res = await get(`${BASE}/api/v1/eventcalendar/eventlist?startDate=${iso(a)}&endDate=${iso(b)}`, iso(a));
  await sleep(700);                          // stay under Court Reserve's rate limit
  for (const e of (await res.json()).Data || []) {
    if (ONLY && !TAG.test(JSON.stringify(e.TagsInfo || [])) && !/academy/i.test(e.EventName || "")) continue;   // tagged Academy, or named "The Academy: ..."
    if (e.IsCanceled || e.StartDateTime.slice(0, 10) !== iso(a)) continue;
    seen.set(e.ReservationId, [e.StartDateTime.slice(0, 10), e.StartDateTime.slice(11, 16), e.EndDateTime.slice(11, 16), type(e), e.EventName.replace(/\s+/g, " ").trim(), e.MaxRegistrants || 0, e.WaitlistCount || 0, e.ReservationId]);
  }
}
const events = [...seen.values()].sort((x, y) => (x[0] + x[1] + x[4]).localeCompare(y[0] + y[1] + y[4]));
writeFileSync("events.json", JSON.stringify({ generated: new Date().toISOString(), events }));
console.log(`wrote ${events.length} events`);
