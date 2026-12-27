// Fails when the built page could talk to a server or load something from one.
//   node scripts/check-page.mjs [file]
// The page also carries a Content-Security-Policy that makes the browser refuse it; this check makes sure it is still there.
import { readFileSync } from "node:fs";

const file = process.argv[2] ?? new URL("../dist/homo-discens.html", import.meta.url);
const page = readFileSync(file, "utf8").replace(/base64,[A-Za-z0-9+/=]+/g, "base64,");
const BAD = [
  ["network API", /\bfetch\s*\(|XMLHttpRequest|WebSocket|EventSource|sendBeacon|RTCPeerConnection|\bimport\s*\(/],
  ["external script, style or picture", /<(?:script|img|iframe)[^>]+src=["']?(?:https?:)?\/\/|<link[^>]+rel=["']?stylesheet|@import|url\(["']?(?:https?:)?\/\//i],
  ["personal profile", /const PROFILE\s*=/],
];
const wrong = BAD.filter(([, pattern]) => pattern.test(page)).map(([name]) => name);
if (!page.includes(`default-src 'none'`)) wrong.push("no Content-Security-Policy");
if (page.includes("<!--SCRIPT-->") || page.includes("<!--STYLE-->")) wrong.push("a placeholder was not filled in");
if (wrong.length) { console.log("WRONG: " + wrong.join("; ")); process.exit(1); }
console.log(`ok: one page of ${Math.round(page.length / 1024)} KB without pictures and fonts, no network, no personal profile`);
