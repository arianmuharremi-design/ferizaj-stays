// Ferizaj Stays server: serves the site, syncs calendars with Airbnb, stores booking requests.
// Run: node server.js     (Node 18+; no packages needed)
//
//   GET  /                          the website
//   GET  /api/availability/:id      blocked date ranges (Airbnb + bookings made on this site)
//   POST /api/requests              a guest's booking request
//   GET  /calendar/:id.ics          this site's bookings as a calendar Airbnb can import
//   GET  /admin/                    host dashboard (password from config.json "adminPassword")
//   GET  /admin/api/bookings        all requests + sync status
//   POST /admin/api/bookings/:id    { status: "confirmed" | "declined" | "pending" }
//   POST /admin/api/blocks          { listing, start, end, note } — block dates yourself
//   GET/POST /admin/api/prices      Airbnb prices, special date prices, fees, car prices, minimum nights

const http = require("http");
const fs = require("fs");
const path = require("path");
const crypto = require("crypto");

const ROOT = __dirname;
const CONFIG = JSON.parse(fs.readFileSync(path.join(ROOT, "config.json"), "utf8"));
const PORT = process.env.PORT || CONFIG.port || 8080;
// On the host, DATA_DIR points at a persistent disk so bookings survive redeploys.
const BOOKINGS_FILE = path.join(process.env.DATA_DIR || path.join(ROOT, "data"), "bookings.json");
const PRICES_FILE = path.join(path.dirname(BOOKINGS_FILE), "prices.json");   // saved from the dashboard's Prices page
const LISTING_IDS = Object.keys(CONFIG.listings);            // apartments (Airbnb sync, calendars)
const SHARED = require("./shared.js");
const CAR_IDS = SHARED.CARS.map(c => c.id);                     // rental cars (no Airbnb)
const ALL_IDS = [...LISTING_IDS, ...CAR_IDS];
const itemName = id => CONFIG.listings[id]?.name || SHARED.make("en").carName(SHARED.byId(id) || { name: id }) || id;

// Secrets come from environment variables (locally: the .env file), never from config.json.
//   ADMIN_USERS="arian:password1,trim:password2"     dashboard logins, one per host/co-host
//   AIRBNB_ICAL_CENTRE_ONE_BEDROOM="https://www.airbnb.com/calendar/ical/....ics"
const ADMIN_USERS = new Map((process.env.ADMIN_USERS || "").split(",").map(s => s.trim()).filter(Boolean)
  .map(s => { const i = s.indexOf(":"); return [s.slice(0, i).trim().toLowerCase(), s.slice(i + 1)]; })
  .filter(([u, p]) => u && p));
const icalEnv = id => process.env["AIRBNB_ICAL_" + id.toUpperCase().replace(/-/g, "_")];
for (const id of LISTING_IDS) CONFIG.listings[id].airbnbIcal = icalEnv(id) || CONFIG.listings[id].airbnbIcal || "";
if (!ADMIN_USERS.size) console.warn("ADMIN_USERS is not set — the host dashboard is disabled.");

/* ---------- Telegram alerts for new requests ----------
   TELEGRAM_BOT_TOKEN  from @BotFather
   TELEGRAM_CHAT_ID    the hosts' group (or a person) the bot posts to
   PUBLIC_URL          optional; defaults to Railway's public domain, used for the dashboard link */
const TG_TOKEN = process.env.TELEGRAM_BOT_TOKEN || "";
const TG_CHAT = process.env.TELEGRAM_CHAT_ID || "";
const PUBLIC_URL = process.env.PUBLIC_URL
  || (process.env.RAILWAY_PUBLIC_DOMAIN ? `https://${process.env.RAILWAY_PUBLIC_DOMAIN}` : `http://localhost:${PORT}`);
const tgEsc = s => String(s ?? "").replace(/[&<>]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;" }[c]));

async function telegram(html) {
  if (!TG_TOKEN || !TG_CHAT) return { ok: false, error: "Telegram is not set up (TELEGRAM_BOT_TOKEN / TELEGRAM_CHAT_ID)" };
  try {
    const r = await fetch(`${process.env.TELEGRAM_API || "https://api.telegram.org"}/bot${TG_TOKEN}/sendMessage`, {
      method: "POST", headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ chat_id: TG_CHAT, text: html, parse_mode: "HTML", disable_web_page_preview: true }),
    });
    const out = await r.json().catch(() => ({}));
    if (!out.ok) console.error(`[telegram] failed: ${out.description || r.status}`);
    return { ok: !!out.ok, error: out.ok ? null : (out.description || `HTTP ${r.status}`) };
  } catch (e) {
    console.error(`[telegram] failed: ${e.message}`);
    return { ok: false, error: e.message };
  }
}

// Lists the groups/chats the bot has seen recently, so hosts can find the TELEGRAM_CHAT_ID.
async function telegramChats() {
  if (!TG_TOKEN) return { ok: false, error: "Add TELEGRAM_BOT_TOKEN first" };
  try {
    const r = await fetch(`${process.env.TELEGRAM_API || "https://api.telegram.org"}/bot${TG_TOKEN}/getUpdates`);
    const out = await r.json().catch(() => ({}));
    if (!out.ok) return { ok: false, error: out.description || `HTTP ${r.status}` };
    const chats = new Map();
    for (const u of out.result || []) {
      const c = (u.my_chat_member || u.message || u.channel_post || u.edited_message || {}).chat;
      if (c) chats.set(c.id, { id: String(c.id), title: c.title || [c.first_name, c.last_name].filter(Boolean).join(" ") || c.username || "", type: c.type });
    }
    return { ok: true, chats: [...chats.values()] };
  } catch (e) {
    return { ok: false, error: e.message };
  }
}

function requestAlert(b) {
  const name = itemName(b.listing);
  const isCar = CAR_IDS.includes(b.listing);
  const nights = Math.round((Date.parse(b.end) - Date.parse(b.start)) / 864e5);
  const d = s => new Date(s + "T00:00:00Z").toLocaleDateString("en-GB", { weekday: "short", day: "numeric", month: "short", timeZone: "UTC" });
  const flag = { sq: "🇦🇱 Shqip", de: "🇩🇪 Deutsch", en: "🇬🇧 English" }[b.lang] || "";
  const wa = b.phone ? b.phone.replace(/\D/g, "").replace(/^00/, "").replace(/^0/, "383") : "";
  return [
    `🔔 <b>New booking request — ${tgEsc(name)}</b>`,
    `📅 ${d(b.start)} → ${d(b.end)} (${nights} ${isCar ? "day" : "night"}${nights === 1 ? "" : "s"})`,
    isCar ? `🚗 Car rental · pick-up: ${b.pickup === "airport" ? "Prishtina Airport (fee on request)" : "Ferizaj"}` : null,
    `👤 ${tgEsc(b.name)}${isCar ? "" : ` · ${b.guests} guest${b.guests === 1 ? "" : "s"}`}${flag ? " · " + flag : ""}`,
    b.phone ? `📞 ${tgEsc(b.phone)}${wa ? ` · <a href="https://wa.me/${wa}">WhatsApp</a>` : ""}` : null,
    b.email ? `✉️ ${tgEsc(b.email)}` : null,
    b.quotedTotal ? `💶 €${b.quotedTotal} quoted` : null,
    b.message ? `💬 ${tgEsc(b.message)}` : null,
    ``,
    `👉 <a href="${PUBLIC_URL}/admin/">Accept or decline in the dashboard</a>`,
  ].filter(l => l !== null).join("\n");
}

/* ---------- prices (dashboard → Prices) ---------- */
function loadPrices() {
  try { return JSON.parse(fs.readFileSync(PRICES_FILE, "utf8")); } catch { return null; }
}
let PRICES = loadPrices();
SHARED.applyPrices(PRICES);

// checks and cleans what the Prices page sends
function cleanPrices(body) {
  const num = (x, lo, hi) => { const n = Number(x); return Number.isFinite(n) && n >= lo && n <= hi ? Math.round(n * 100) / 100 : null; };
  const f = body && body.fees || {};
  const fees = { guest: num(f.guest, 0, 40), host: num(f.host, 0, 40), keep: num(f.keep, 0, 100) };
  if (Object.values(fees).some(x => x === null)) return [null, "Fees must be numbers (Airbnb fees 0–40%, share you keep 0–100%)."];
  const items = {};
  for (const id of LISTING_IDS) {
    const it = (body.items || {})[id] || {};
    const airbnb = num(it.airbnb, 1, 5000);
    if (airbnb === null) return [null, `${itemName(id)}: enter the Airbnb nightly price.`];
    const minNights = Math.round(num(it.minNights, 1, 60) || 1);
    const ranges = [];
    for (const r of (it.ranges || []).slice(0, 200)) {
      const price = num(r.price, 1, 5000);
      if (!ISO.test(r.from || "") || !ISO.test(r.to || "") || r.from > r.to || price === null)
        return [null, `${itemName(id)}: check the special prices (dates and price).`];
      ranges.push({ from: r.from, to: r.to, price });
    }
    items[id] = { airbnb, minNights, ranges };
  }
  const cars = {};
  for (const id of CAR_IDS) {
    const p = num((body.cars || {})[id], 1, 5000);
    if (p === null) return [null, `${itemName(id)}: enter the price per day.`];
    cars[id] = p;
  }
  return [{ fees, items, cars }, null];
}
function savePrices(body, by) {
  const [clean, err] = cleanPrices(body);
  if (err) return [400, { error: err }];
  clean.updatedAt = new Date().toISOString(); clean.updatedBy = by;
  fs.mkdirSync(path.dirname(PRICES_FILE), { recursive: true });
  fs.writeFileSync(PRICES_FILE + ".tmp", JSON.stringify(clean, null, 2));
  fs.renameSync(PRICES_FILE + ".tmp", PRICES_FILE);
  PRICES = clean;
  SHARED.applyPrices(PRICES);
  console.log(`[admin] ${by}: prices saved`);
  return [200, pricesOverview()];
}
// what the Prices page shows: saved values, or today's prices as a starting point
function pricesOverview() {
  return {
    saved: !!PRICES, updatedAt: PRICES?.updatedAt || null, updatedBy: PRICES?.updatedBy || null,
    fees: PRICES?.fees || { guest: 14, host: 3, keep: 50 },
    listings: LISTING_IDS.map(id => {
      const p = SHARED.byId(id), it = PRICES?.items?.[id];
      return { id, name: itemName(id), airbnb: it?.airbnb ?? p.codePrice, minNights: it?.minNights ?? p.codeMinNights, ranges: it?.ranges || [] };
    }),
    cars: SHARED.CARS.map(c => ({ id: c.id, name: itemName(c.id), price: PRICES?.cars?.[c.id] ?? c.codePrice })),
  };
}

/* ---------- bookings made on this site ---------- */
function loadBookings() {
  try { return JSON.parse(fs.readFileSync(BOOKINGS_FILE, "utf8")); } catch { return []; }
}
function saveBookings(list) {
  fs.mkdirSync(path.dirname(BOOKINGS_FILE), { recursive: true });
  const tmp = BOOKINGS_FILE + ".tmp";
  fs.writeFileSync(tmp, JSON.stringify(list, null, 2));
  fs.renameSync(tmp, BOOKINGS_FILE);
}
// "pending" requests hold their dates too, so nobody books them on Airbnb while you decide.
// Set a booking's status to "declined" in data/bookings.json to free its dates.
const activeBookings = id => loadBookings().filter(b => b.listing === id && b.status !== "declined");

/* ---------- Airbnb calendar import ---------- */
const airbnbBlocks = {};   // listing id -> { ranges: [[start,end]], updated, error }

function parseIcal(text) {
  const lines = text.replace(/\r\n[ \t]/g, "").replace(/\n[ \t]/g, "").split(/\r?\n/);
  const ranges = []; let ev = null;
  const toIso = v => { const d = v.match(/(\d{4})(\d{2})(\d{2})/); return d ? `${d[1]}-${d[2]}-${d[3]}` : null; };
  for (const line of lines) {
    if (line === "BEGIN:VEVENT") ev = {};
    else if (line === "END:VEVENT") { if (ev && ev.start && ev.end) ranges.push([ev.start, ev.end]); ev = null; }
    else if (ev && line.startsWith("DTSTART")) ev.start = toIso(line.split(":").pop());
    else if (ev && line.startsWith("DTEND")) ev.end = toIso(line.split(":").pop());
  }
  return ranges;
}

async function readCalendar(src) {
  if (/^https?:\/\//.test(src)) {
    const res = await fetch(src, { headers: { "User-Agent": "FerizajStays-CalendarSync/1.0" } });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    return res.text();
  }
  return fs.readFileSync(path.resolve(ROOT, src), "utf8");   // local file, for testing
}

async function syncAirbnb() {
  for (const id of LISTING_IDS) {
    const src = CONFIG.listings[id].airbnbIcal;
    if (!src) continue;
    try {
      const ranges = parseIcal(await readCalendar(src));
      airbnbBlocks[id] = { ranges, updated: new Date().toISOString(), error: null };
      console.log(`[sync] ${id}: ${ranges.length} blocked periods from Airbnb`);
    } catch (e) {
      // keep the last good copy so a temporary Airbnb outage doesn't open up booked dates
      airbnbBlocks[id] = { ...(airbnbBlocks[id] || { ranges: [] }), error: String(e.message || e) };
      console.error(`[sync] ${id}: failed (${e.message}) — keeping previous data`);
    }
  }
}

// days on which every car of a model is booked
function carFullRanges(id) {
  const units = SHARED.byId(id)?.units || 1, count = {};
  for (const b of activeBookings(id))
    for (let d = new Date(b.start + "T00:00:00Z"); d < new Date(b.end + "T00:00:00Z"); d.setUTCDate(d.getUTCDate() + 1)) {
      const k = d.toISOString().slice(0, 10); count[k] = (count[k] || 0) + 1;
    }
  return Object.keys(count).filter(k => count[k] >= units).sort().map(k => {
    const e = new Date(k + "T00:00:00Z"); e.setUTCDate(e.getUTCDate() + 1); return [k, e.toISOString().slice(0, 10)];
  });
}

function blockedRanges(id) {
  if (CAR_IDS.includes(id)) return carFullRanges(id);
  return [
    ...(airbnbBlocks[id]?.ranges || []),
    ...activeBookings(id).map(b => [b.start, b.end]),
  ];
}

/* ---------- calendar export for Airbnb ---------- */
function exportIcal(id) {
  const stamp = new Date().toISOString().replace(/[-:]/g, "").replace(/\.\d+/, "");
  const d = s => s.replace(/-/g, "");
  const events = activeBookings(id).map(b => [
    "BEGIN:VEVENT",
    `UID:${b.id}@ferizajstays`,
    `DTSTAMP:${stamp}`,
    `DTSTART;VALUE=DATE:${d(b.start)}`,
    `DTEND;VALUE=DATE:${d(b.end)}`,
    "SUMMARY:Booked on Ferizaj Stays",
    "END:VEVENT",
  ].join("\r\n"));
  return ["BEGIN:VCALENDAR", "VERSION:2.0", "PRODID:-//Ferizaj Stays//Calendar//EN", "CALSCALE:GREGORIAN",
    ...events, "END:VCALENDAR", ""].join("\r\n");
}

/* ---------- booking requests ---------- */
const ISO = /^\d{4}-\d{2}-\d{2}$/;
const overlaps = (a1, a2, b1, b2) => a1 < b2 && b1 < a2;   // end dates are checkout days (exclusive)
const clip = (v, n) => String(v ?? "").trim().slice(0, n);

function checkDates(listing, start, end) {
  if (!ALL_IDS.includes(listing)) return "Unknown apartment or car";
  if (!ISO.test(start) || !ISO.test(end) || start >= end) return "Invalid dates";
  if (start < new Date().toISOString().slice(0, 10)) return "Check-in is in the past";
  return null;
}

function quote(listing, start, end) {
  const item = SHARED.byId(listing), n = Math.round((Date.parse(end) - Date.parse(start)) / 864e5);
  return CAR_IDS.includes(listing) ? item.price * n : SHARED.stayPrice(item, n, start).total;
}

function createRequest(body) {
  const { listing, start, end } = body;
  const bad = checkDates(listing, start, end);
  if (bad) return [400, { error: bad }];
  if (!SHARED.CARS_ON && CAR_IDS.includes(listing)) return [400, { error: "Car rental is not available at the moment" }];
  const minN = SHARED.byId(listing)?.minNights || 1;
  if (Math.round((Date.parse(end) - Date.parse(start)) / 864e5) < minN) return [400, { error: `Minimum stay is ${minN} nights` }];
  const name = clip(body.name, 100), phone = clip(body.phone, 40), email = clip(body.email, 120);
  if (!name || (!phone && !email)) return [400, { error: "Name and a phone number or email are required" }];
  if (blockedRanges(listing).some(([s, e]) => overlaps(start, end, s, e)))
    return [409, { error: "Sorry, those dates were just booked. Please choose other dates." }];

  const booking = {
    id: crypto.randomUUID(), listing, start, end,
    guests: Math.max(1, Math.min(20, parseInt(body.guests) || 1)),
    name, phone, email, message: clip(body.message, 1000),
    quotedTotal: quote(listing, start, end),
    lang: ["sq", "de", "en"].includes(body.lang) ? body.lang : "en",
    ...(CAR_IDS.includes(listing) ? { pickup: body.pickup === "airport" ? "airport" : "ferizaj" } : {}),
    source: "website", status: "pending", createdAt: new Date().toISOString(),
  };
  saveBookings([...loadBookings(), booking]);
  console.log(`[request] ${listing} ${start} → ${end} from ${name}`);
  telegram(requestAlert(booking));   // don't make the guest wait for Telegram
  return [201, { ok: true, id: booking.id }];
}

/* ---------- host dashboard ---------- */
const sha = s => crypto.createHash("sha256").update(String(s)).digest();
// returns the logged-in host's name, or null
function adminUser(req) {
  const h = req.headers.authorization || "";
  if (!h.startsWith("Basic ")) return null;
  const [user = "", pass = ""] = Buffer.from(h.slice(6), "base64").toString().split(/:(.*)/s);
  const expected = ADMIN_USERS.get(user.trim().toLowerCase());
  const ok = crypto.timingSafeEqual(sha(pass), sha(expected ?? crypto.randomUUID()));
  return expected !== undefined && ok ? user.trim().toLowerCase() : null;
}

function adminOverview(me) {
  return {
    cars: SHARED.CARS.map(c => ({ id: c.id, name: SHARED.make("en").carName(c), units: c.units })),
    me, telegram: TG_TOKEN && TG_CHAT ? "connected" : TG_TOKEN ? "needs-chat" : "off",
    listings: LISTING_IDS.map(id => ({
      id, name: CONFIG.listings[id].name || id,
      airbnbConnected: !!CONFIG.listings[id].airbnbIcal,
      syncedAt: airbnbBlocks[id]?.updated || null, syncError: airbnbBlocks[id]?.error || null,
      airbnbBlocked: airbnbBlocks[id]?.ranges || [],
    })),
    bookings: loadBookings().sort((a, b) => a.start.localeCompare(b.start)),
  };
}

function setStatus(id, status, by) {
  if (!["confirmed", "declined", "pending"].includes(status)) return [400, { error: "Invalid status" }];
  const list = loadBookings();
  const b = list.find(x => x.id === id);
  if (!b) return [404, { error: "Booking not found" }];
  if (b.status === "declined" && status !== "declined") {
    // re-opening a declined request: make sure the dates are still free
    const clash = blockedRanges(b.listing).some(([s, e]) => overlaps(b.start, b.end, s, e));
    if (clash) return [409, { error: "Those dates have been taken since. Can't reopen this request." }];
  }
  b.status = status; b.updatedAt = new Date().toISOString(); b.updatedBy = by;
  saveBookings(list);
  console.log(`[admin] ${by}: ${b.listing} ${b.start} → ${b.end}: ${status}`);
  return [200, { ok: true, booking: b }];
}

function addBlock(body, by) {
  const { listing, start, end } = body;
  const bad = checkDates(listing, start, end);
  if (bad) return [400, { error: bad }];
  if (blockedRanges(listing).some(([s, e]) => overlaps(start, end, s, e)))
    return [409, { error: "Some of those dates are already booked." }];
  const block = {
    id: crypto.randomUUID(), listing, start, end, guests: 0,
    name: clip(body.note, 100) || "Blocked by host", phone: "", email: "", message: "",
    source: "manual", status: "confirmed", createdAt: new Date().toISOString(), updatedBy: by,
  };
  saveBookings([...loadBookings(), block]);
  return [201, { ok: true, booking: block }];
}

function readJson(req, cb) {
  let raw = "";
  req.on("data", c => { raw += c; if (raw.length > 200000) req.destroy(); });
  req.on("end", () => { let body; try { body = JSON.parse(raw); } catch { body = null; } cb(body); });
}

/* ---------- pages for Google: one per language, apartment and car ---------- */
const OG_LOCALE = { sq: "sq_AL", de: "de_DE", en: "en_GB" };
const clipText = (s, n) => s.length <= n ? s : s.slice(0, s.lastIndexOf(" ", n - 1)) + "…";
const abs = u => u.startsWith("/") ? PUBLIC_URL + u : u;   // photos on our own site need the full address
const jsonLd = o => `<script type="application/ld+json">${JSON.stringify(o).replace(/</g, "\\u003c")}</script>`;

// language for "/": a choice the visitor made before, else their browser's languages, else English
function preferredLang(req) {
  const c = (req.headers.cookie || "").match(/(?:^|;\s*)lang=(sq|de|en)/);
  if (c) return c[1];
  for (const part of String(req.headers["accept-language"] || "").split(",")) {
    const l = part.trim().slice(0, 2).toLowerCase();
    if (SHARED.LANGS.includes(l)) return l;
  }
  return "en";
}

function renderPage(lang, p, page = "home") {
  const guide = page === "guide";
  const { esc, T, LANGS, PROPERTIES } = SHARED;
  const H = SHARED.make(lang);
  const slug = p ? p.slug : guide ? SHARED.GUIDE.slug : "";
  const pageUrl = `${PUBLIC_URL}/${lang}/${slug}`;
  const car = p && p.kind === "car";
  const title = car ? T[lang].carTitle(H.carName(p), H.tr(p.subtitle)) : p ? T[lang].aptTitle(p.name, H.tr(p.subtitle)) : guide ? `${H.tr(SHARED.GUIDE.title)} | Ferizaj Stays` : H.t("pageTitle");
  const desc = car ? clipText(H.tr(p.description), 158) : p ? clipText(H.tr(p.description)[0], 158) : guide ? H.tr(SHARED.GUIDE.metaDesc) : H.t("metaDesc");
  const image = abs((p && p.photos.length ? p : PROPERTIES[0]).photos[0]);
  const prices = PROPERTIES.map(x => x.price);
  const business = {
    "@type": "LodgingBusiness", name: "Ferizaj Stays", url: `${PUBLIC_URL}/${lang}/`, logo: `${PUBLIC_URL}/brand/logo-mark-512.png`, sameAs: ["https://www.facebook.com/ferizajstays", "https://www.instagram.com/ferizajstays/"],
    telephone: "+383 49 947 897", priceRange: `€${Math.min(...prices)}–€${Math.max(...prices)}`,
    image: PROPERTIES.map(x => abs(x.photos[0])),
    address: { "@type": "PostalAddress", addressLocality: "Ferizaj", addressCountry: "XK" },
    knowsLanguage: ["sq", "de", "en"], checkinTime: "15:00", checkoutTime: "11:00", petsAllowed: false,
  };
  const apartment = x => ({
    "@type": "Apartment", name: H.title(x), url: `${PUBLIC_URL}/${lang}/${x.slug}`,
    description: H.tr(x.description).join(" "), image: x.photos.map(abs),
    numberOfRooms: x.bedrooms + 1, numberOfBedrooms: x.bedrooms, numberOfBathroomsTotal: x.baths,
    occupancy: { "@type": "QuantitativeValue", maxValue: x.guests }, petsAllowed: false,
    ...(x.building ? { floorLevel: String(x.building.floor) } : {}),
    amenityFeature: x.amenities.map(a => ({ "@type": "LocationFeatureSpecification", name: H.tr(SHARED.A[a]), value: true })),
    address: business.address,
  });
  const structured = car
    ? { "@context": "https://schema.org", "@type": "Car", name: H.carTitle(p), url: pageUrl, ...(p.photos.length ? { image: p.photos.map(abs) } : {}), description: H.tr(p.description),
        ...(p.features.includes("automatic") ? { vehicleTransmission: "Automatic" } : {}), vehicleSeatingCapacity: p.seatsLabel === "seats9" ? 9 : 5,
        offers: { "@type": "Offer", price: p.price, priceCurrency: "EUR", unitText: "DAY", areaServed: "Ferizaj, Kosovo", seller: { "@type": "Organization", name: "Ferizaj Stays", telephone: "+383 49 947 897" } } }
    : p
    ? { "@context": "https://schema.org", ...apartment(p), containedInPlace: business }
    : { "@context": "https://schema.org", ...business, containsPlace: PROPERTIES.map(apartment) };

  const head = [
    `<title>${esc(title)}</title>`,
    `<meta name="description" content="${esc(desc)}">`,
    `<link rel="canonical" href="${pageUrl}">`,
    ...LANGS.map(l => `<link rel="alternate" hreflang="${l}" href="${PUBLIC_URL}/${l}/${slug}">`),
    `<link rel="alternate" hreflang="x-default" href="${slug ? `${PUBLIC_URL}/en/${slug}` : `${PUBLIC_URL}/`}">`,
    `<meta property="og:type" content="website">`,
    `<meta property="og:site_name" content="Ferizaj Stays">`,
    `<meta property="og:title" content="${esc(title)}">`,
    `<meta property="og:description" content="${esc(desc)}">`,
    `<meta property="og:url" content="${pageUrl}">`,
    `<meta property="og:image" content="${image}">`,
    `<meta property="og:image:alt" content="${esc(p ? (car ? H.carTitle(p) : H.title(p)) : "Ferizaj Stays")}">`,
    `<meta property="og:locale" content="${OG_LOCALE[lang]}">`,
    ...LANGS.filter(l => l !== lang).map(l => `<meta property="og:locale:alternate" content="${OG_LOCALE[l]}">`),
    `<meta name="twitter:card" content="summary_large_image">`,
    process.env.GOOGLE_SITE_VERIFICATION ? `<meta name="google-site-verification" content="${esc(process.env.GOOGLE_SITE_VERIFICATION)}">` : "",
    jsonLd(structured),
    // breadcrumbs (home › page) on apartment, car and guide pages
    slug ? jsonLd({ "@context": "https://schema.org", "@type": "BreadcrumbList", itemListElement: [
      { "@type": "ListItem", position: 1, name: "Ferizaj Stays", item: `${PUBLIC_URL}/${lang}/` },
      { "@type": "ListItem", position: 2, name: car ? H.carTitle(p) : p ? H.title(p) : H.tr(SHARED.GUIDE.title), item: pageUrl },
    ] }) : "",
    !slug ? jsonLd({ "@context": "https://schema.org", "@type": "FAQPage", mainEntity: SHARED.FAQ.filter(f => SHARED.CARS_ON || !f.cars).map(f => ({
      "@type": "Question", name: H.tr(f.q), acceptedAnswer: { "@type": "Answer", text: H.tr(f.a) } })) }) : "",
  ].filter(Boolean).join("\n");

  let html = fs.readFileSync(path.join(ROOT, "index.html"), "utf8")
    .replace(/<!--SEO:START-->[\s\S]*?<!--SEO:END-->/, head)
    .replace(/<html lang="\w+">/, `<html lang="${lang}">`)
    .replace('<script src="/shared.js"></script>', () => `${PRICES ? `<script>window.PRICES=${JSON.stringify(PRICES).replace(/</g, "\\u003c")}</script>\n` : ""}<script src="/shared.js"></script>`)
    // page text in the right language, so it is readable without JavaScript
    .replace(/(data-i18n="(\w+)"[^>]*>)[^<]*</g, (_, open, key) => `${open}${esc(H.t(key))}<`)
    // maps stay hidden until the real apartment locations are in (MAPS_ON in shared.js)
    .replace(/\n\s*<div class="mapcol">.*<\/div><\/div>/, m => SHARED.MAPS_ON ? m : "")
    .replace('<div class="split">', SHARED.MAPS_ON ? '<div class="split">' : '<div class="split nomap">')
    .replace('<div class="grid" id="grid"></div>', `<div class="grid" id="grid">${PROPERTIES.map(H.cardHTML).join("")}</div>`)
    .replace('<div class="rv-grid" id="revList"></div>', `<div class="rv-grid" id="revList">${H.reviewsHTML()}</div>`)
    .replace('<div class="faq-list" id="faqList"></div>', `<div class="faq-list" id="faqList">${H.faqHTML()}</div>`)
    .replace('<div class="cars-grid" id="carsGrid"></div>', `<div class="cars-grid" id="carsGrid">${SHARED.CARS.map(H.carCardHTML).join("")}</div>`)
    // rent-a-car hidden for now (CARS_ON in shared.js): section, menu and footer links, "why" item
    .replace(/\n<section id="cars">[\s\S]*?<\/section>\n/, m => SHARED.CARS_ON ? m : "\n")
    .replace(/<a href="#cars"[^>]*>[^<]*<\/a>/g, m => SHARED.CARS_ON ? m : "")
    .replace(/\n\s*<div class="why-item"><span class="why-ic">🚗<\/span>.*<\/div>/, m => SHARED.CARS_ON ? m : "")
    .replace('<div class="why-grid">', SHARED.CARS_ON ? '<div class="why-grid">' : '<div class="why-grid" style="--n:3">')
    .replace(/(<a data-lang="(\w+)" lang="\w+" hreflang="\w+") href="[^"]*">/g,
      (_, open, l) => `${open} href="/${l}/${slug}"${l === lang ? ' class="on"' : ""}>`)
    .replace('<a class="back" id="back" href="/"', `<a class="back" id="back" href="/${lang}/"`)
    .replace(/<a class="logo" href="\/">/g, `<a class="logo" href="/${lang}/">`);
  // guide links in the menu, home teaser and footer point at this language
  html = html.replace(/href="\/en\/things-to-do"/g, `href="/${lang}/${SHARED.GUIDE.slug}"`);
  if (guide) html = html
    // the guide replaces the home page sections; menu links go back to the home page
    .replace(/<section class="hero" id="hero">[\s\S]*?(?=<footer)/, () => H.guideHTML() + "\n\n")
    .replace('<header id="top">', '<header id="top" class="solid">')
    .replace("<body>", '<body data-page="guide">')
    .replace(/<nav>([\s\S]*?)<\/nav>/, n => n.replace(/href="#(\w+)"/g, `href="/${lang}/#$1"`));
  if (p) html = html
    // one main heading per page: on apartment pages that's the apartment's name
    .replace(/<h1 data-i18n="heroTitle">([^<]*)<\/h1>/, '<div class="hero-title" data-i18n="heroTitle">$1</div>')
    .replace('<header id="top">', '<header id="top" class="solid">')
    .replace('<div class="overlay" id="detail">', '<div class="overlay open" id="detail">')
    .replace(/(<a class="back" id="back" href="[^"]*" data-i18n="back">)[^<]*/, (m0, open) => open + esc(car ? H.t("carsBack") : H.t("back")))
    .replace('<div class="wrap detail" id="detailBody"></div>', `<div class="wrap detail" id="detailBody">${car ? H.carDetailHTML(p) : H.detailHTML(p)}</div>`)
    .replace("<body>", '<body style="overflow:hidden">');
  return html;
}

function sitemap() {
  const { LANGS, PROPERTIES } = SHARED;
  const photosFor = slug => {
    const x = [...PROPERTIES, ...SHARED.CARS].find(i => i.slug === slug);
    return (x ? x.photos : slug ? [] : PROPERTIES.map(i => i.photos[0])).filter(u => u.startsWith("/photos/"));
  };
  const pages = ["", ...PROPERTIES.map(p => p.slug), ...(SHARED.CARS_ON ? SHARED.CARS.map(c => c.slug) : []), SHARED.GUIDE.slug];
  const urls = pages.flatMap(slug => LANGS.map(lang => [
    `<url><loc>${PUBLIC_URL}/${lang}/${slug}</loc>`,
    ...LANGS.map(l => `<xhtml:link rel="alternate" hreflang="${l}" href="${PUBLIC_URL}/${l}/${slug}"/>`),
    ...(photosFor(slug)).map(u => `<image:image><image:loc>${PUBLIC_URL}${u}</image:loc></image:image>`),
    `<changefreq>weekly</changefreq><priority>${slug ? "0.8" : "1.0"}</priority></url>`,
  ].join("")));
  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">\n${urls.join("\n")}\n</urlset>\n`;
}

/* ---------- http ---------- */
function send(res, status, body, type = "application/json; charset=utf-8", headers = {}) {
  res.writeHead(status, { "Content-Type": type, "Cache-Control": "no-store", ...headers });
  res.end(typeof body === "string" ? body : JSON.stringify(body));
}
const redirect = (res, status, to, headers = {}) => { res.writeHead(status, { Location: to, ...headers }); res.end(); };
const HTML = "text/html; charset=utf-8";
const PAGE_CACHE = { "Cache-Control": "public, max-age=60" };

http.createServer((req, res) => {
  const url = new URL(req.url, "http://x");
  let m;
  if (req.method === "GET" || req.method === "HEAD") {
    // "/" sends visitors to their language; old ?lang= links keep working
    if (url.pathname === "/" || url.pathname === "/index.html") {
      const q = url.searchParams.get("lang");
      if (SHARED.LANGS.includes(q)) return redirect(res, 301, `/${q}/`);
      return redirect(res, 302, `/${preferredLang(req)}/`, { Vary: "Accept-Language, Cookie", "Cache-Control": "no-store" });
    }
    if ((m = url.pathname.match(/^\/(sq|de|en)$/))) return redirect(res, 301, `/${m[1]}/`);
    if ((m = url.pathname.match(/^\/(sq|de|en)\/$/))) return send(res, 200, renderPage(m[1]), HTML, PAGE_CACHE);
    if ((m = url.pathname.match(/^\/(sq|de|en)\/([\w-]+)\/?$/))) {
      const OLD = { "arch-point": "centrum", "intercon": "panorama", "dream-palace": "mountain-view" };   // renamed Dec 2026
      if (OLD[m[2]]) return redirect(res, 301, `/${m[1]}/${OLD[m[2]]}`);
      const p = SHARED.bySlug(m[2]);
      if (m[2] === SHARED.GUIDE.slug) return url.pathname.endsWith("/") ? redirect(res, 301, `/${m[1]}/${m[2]}`) : send(res, 200, renderPage(m[1], null, "guide"), HTML, PAGE_CACHE);
      if (!p && !SHARED.CARS_ON && SHARED.CARS.some(c => c.slug === m[2])) return redirect(res, 301, `/${m[1]}/`);
      if (p) return url.pathname.endsWith("/") ? redirect(res, 301, `/${m[1]}/${p.slug}`) : send(res, 200, renderPage(m[1], p), HTML, PAGE_CACHE);
    }
    // our own photos (resized copies), cached by browsers for 30 days
    if ((m = url.pathname.match(/^\/photos\/([a-z0-9-]+)\/(\d{2}(?:-sm)?\.jpg)$/))) {
      const file = path.join(ROOT, "photos", m[1], m[2]);
      if (fs.existsSync(file)) {
        res.writeHead(200, { "Content-Type": "image/jpeg", "Cache-Control": "public, max-age=2592000" });
        return fs.createReadStream(file).pipe(res);
      }
    }
    // logo files (brand/)
    if ((m = url.pathname.match(/^\/brand\/([a-z0-9-]+\.(svg|png))$/))) {
      const file = path.join(ROOT, "brand", m[1]);
      if (fs.existsSync(file)) {
        res.writeHead(200, { "Content-Type": m[2] === "svg" ? "image/svg+xml" : "image/png", "Cache-Control": "public, max-age=604800" });
        return fs.createReadStream(file).pipe(res);
      }
    }
    if (url.pathname === "/shared.js")
      return send(res, 200, fs.readFileSync(path.join(ROOT, "shared.js"), "utf8"), "text/javascript; charset=utf-8", PAGE_CACHE);
    if (url.pathname === "/sitemap.xml") return send(res, 200, sitemap(), "application/xml; charset=utf-8", PAGE_CACHE);
    if (url.pathname === "/robots.txt")
      return send(res, 200, `User-agent: *\nAllow: /\nDisallow: /admin/\nDisallow: /api/\n\nSitemap: ${PUBLIC_URL}/sitemap.xml\n`, "text/plain; charset=utf-8", PAGE_CACHE);
  }

  if (req.method === "GET" && (m = url.pathname.match(/^\/api\/availability\/([\w-]+)$/))) {
    if (!ALL_IDS.includes(m[1])) return send(res, 404, { error: "Unknown apartment or car" });
    return send(res, 200, { blocked: blockedRanges(m[1]), syncedAt: airbnbBlocks[m[1]]?.updated || null });
  }

  if (req.method === "GET" && (m = url.pathname.match(/^\/calendar\/([\w-]+)\.ics$/))) {
    if (!LISTING_IDS.includes(m[1])) return send(res, 404, "Not found", "text/plain");
    return send(res, 200, exportIcal(m[1]), "text/calendar; charset=utf-8");
  }

  if (req.method === "POST" && url.pathname === "/api/requests")
    return readJson(req, body => body ? send(res, ...createRequest(body)) : send(res, 400, { error: "Bad request" }));

  if (url.pathname === "/admin" ) { res.writeHead(301, { Location: "/admin/" }); return res.end(); }
  if (url.pathname.startsWith("/admin/")) {
    if (!ADMIN_USERS.size) return send(res, 503, "Set ADMIN_USERS to enable the host dashboard.", "text/plain");
    const me = adminUser(req);
    if (!me) {
      res.writeHead(401, { "WWW-Authenticate": 'Basic realm="Ferizaj Stays host", charset="UTF-8"', "Content-Type": "text/plain" });
      return res.end("Login required");
    }
    if (req.method === "GET" && url.pathname === "/admin/")
      return send(res, 200, fs.readFileSync(path.join(ROOT, "admin.html"), "utf8"), "text/html; charset=utf-8");
    if (req.method === "GET" && url.pathname === "/admin/api/bookings") return send(res, 200, adminOverview(me));
    if (req.method === "POST" && (m = url.pathname.match(/^\/admin\/api\/bookings\/([\w-]+)$/)))
      return readJson(req, body => send(res, ...setStatus(m[1], body?.status, me)));
    if (req.method === "POST" && url.pathname === "/admin/api/blocks")
      return readJson(req, body => body ? send(res, ...addBlock(body, me)) : send(res, 400, { error: "Bad request" }));
    if (req.method === "GET" && url.pathname === "/admin/api/prices") return send(res, 200, pricesOverview());
    if (req.method === "POST" && url.pathname === "/admin/api/prices")
      return readJson(req, body => body ? send(res, ...savePrices(body, me)) : send(res, 400, { error: "Bad request" }));
    if (req.method === "GET" && url.pathname === "/admin/api/telegram-chats")
      return telegramChats().then(r => send(res, r.ok ? 200 : 502, r));
    if (req.method === "POST" && url.pathname === "/admin/api/telegram-test")
      return telegram(`✅ Test from the Ferizaj Stays dashboard (sent by ${tgEsc(me)}). New booking requests will appear here.`)
        .then(r => send(res, r.ok ? 200 : 502, r));
    if (req.method === "POST" && url.pathname === "/admin/api/sync")
      return syncAirbnb().then(() => send(res, 200, adminOverview(me)));
  }

  if (url.pathname === "/healthz") return send(res, 200, { ok: true });

  send(res, 404, "Not found", "text/plain");
}).listen(PORT, () => console.log(`Ferizaj Stays running on http://localhost:${PORT}`));

syncAirbnb();
setInterval(syncAirbnb, (CONFIG.refreshMinutes || 15) * 60 * 1000);
