// Pulls the public Ethical Tech CoLab Luma calendar (iCal feed) into
// src/content/luma-events.json. The site is statically exported, so the Media
// and Events page reads this snapshot and splits it into upcoming / past in the
// browser by today's date. Re-run (npm run sync:luma) and redeploy to pick up
// newly created events.
import { writeFileSync } from "node:fs";
import { fileURLToPath } from "node:url";

const CAL_ID = "cal-K8OZeJpVPRcaixV";
const FEED = `https://api.lu.ma/ics/get?entity=calendar&id=${CAL_ID}`;
const OUT = fileURLToPath(new URL("../src/content/luma-events.json", import.meta.url));

const res = await fetch(FEED);
if (!res.ok) throw new Error(`Luma feed returned ${res.status}`);
const ics = (await res.text()).replace(/\r?\n[ \t]/g, ""); // unfold lines

const unescape = (s) =>
  s.replace(/\\n/gi, "\n").replace(/\\([,;\\])/g, "$1");
const iso = (v) =>
  v && `${v.slice(0, 4)}-${v.slice(4, 6)}-${v.slice(6, 8)}T${v.slice(9, 11)}:${v.slice(11, 13)}:${v.slice(13, 15)}Z`;

const events = [];
for (const block of ics.split("BEGIN:VEVENT").slice(1)) {
  const f = {};
  for (const line of block.split(/\r?\n/)) {
    const m = line.match(/^([A-Z-]+)(?:;[^:]*)?:(.*)$/);
    if (m && !(m[1] in f)) f[m[1]] = m[2];
  }
  if (!f.SUMMARY || !f.DTSTART) continue;
  const desc = unescape(f.DESCRIPTION ?? "");
  const url =
    desc.match(/information at:\s*(https?:\/\/\S+)/)?.[1] ?? f.LOCATION ?? "";
  const hosts = desc.match(/Hosted by ([^\n]+)/)?.[1]?.trim();
  events.push({
    title: unescape(f.SUMMARY).replace(/\s+/g, " ").trim(),
    start: iso(f.DTSTART),
    end: iso(f.DTEND),
    url,
    ...(hosts ? { hosts } : {}),
  });
}
events.sort((a, b) => a.start.localeCompare(b.start));
writeFileSync(OUT, JSON.stringify({ calendar: "https://luma.com/ethical-tech-colab", events }, null, 2) + "\n");
console.log(`Wrote ${events.length} Luma events to src/content/luma-events.json`);
