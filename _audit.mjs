import puppeteer from "puppeteer-core";

const CHROME = "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome";
const BASE = process.env.BASE || "http://localhost:3000";
const paths = ["/", "/work", "/work/eis-bear-solutions", "/services", "/about", "/contact"];
const widths = [375, 390, 768, 1024];

const browser = await puppeteer.launch({
  executablePath: CHROME,
  headless: "shell",
  args: ["--no-sandbox", "--hide-scrollbars"],
});

const page = await browser.newPage();

for (const w of widths) {
  for (const p of paths) {
    await page.setViewport({ width: w, height: 900, deviceScaleFactor: 2, isMobile: w < 768, hasTouch: w < 768 });
    await page.goto(BASE + p, { waitUntil: "networkidle0", timeout: 60000 });
    await new Promise(r => setTimeout(r, 400));
    const res = await page.evaluate((vw) => {
      const doc = document.documentElement;
      const out = {
        viewportMeta: document.querySelector('meta[name=viewport]')?.content ?? null,
        scrollW: doc.scrollWidth,
        clientW: doc.clientWidth,
        offenders: [],
        smallTargets: [],
      };
      if (doc.scrollWidth > doc.clientWidth + 1) {
        for (const el of document.querySelectorAll("*")) {
          const r = el.getBoundingClientRect();
          if (r.width === 0 || r.height === 0) continue;
          if (r.right > doc.clientWidth + 1 || r.left < -1) {
            const cs = getComputedStyle(el);
            // skip if an ancestor already clips
            out.offenders.push({
              sel: el.tagName.toLowerCase() + (el.className && typeof el.className === "string" ? "." + el.className.trim().split(/\s+/).slice(0,4).join(".") : ""),
              left: Math.round(r.left), right: Math.round(r.right), w: Math.round(r.width),
              overflowX: cs.overflowX,
            });
          }
        }
      }
      if (vw < 768) {
        for (const el of document.querySelectorAll('a,button,summary,input,textarea,[role=tab]')) {
          const r = el.getBoundingClientRect();
          if (r.width === 0 || r.height === 0) continue;
          if (r.height < 40) {
            out.smallTargets.push({
              sel: el.tagName.toLowerCase() + (typeof el.className === "string" && el.className ? "." + el.className.trim().split(/\s+/).slice(0,3).join(".") : ""),
              text: (el.textContent||"").trim().slice(0,34), h: Math.round(r.height), w: Math.round(r.width),
            });
          }
        }
      }
      return out;
    }, w);
    const over = res.scrollW - res.clientW;
    console.log(`\n### ${w}px ${p}  scrollW=${res.scrollW} clientW=${res.clientW} overflow=${over}`);
    if (w === 375 && p === "/") console.log("viewport meta:", res.viewportMeta);
    const seen = new Set();
    for (const o of res.offenders.slice(0, 40)) {
      const k = o.sel + o.left + o.right;
      if (seen.has(k)) continue; seen.add(k);
      console.log("  OVERFLOW", JSON.stringify(o));
    }
    const ts = new Set();
    for (const t of res.smallTargets) {
      const k = t.sel + t.h;
      if (ts.has(k)) continue; ts.add(k);
      console.log("  TAP<40", JSON.stringify(t));
    }
  }
}
await browser.close();
