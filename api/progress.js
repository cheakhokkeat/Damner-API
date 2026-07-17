// api/progress.js
// A tiny serverless function that draws a HUD-style progress bar SVG on demand.
// Deploy this to Vercel (free) and call it like:
//   https://YOUR-PROJECT.vercel.app/api/progress?label=HTML5&percent=80&color=73E5A6
//
// Change the "percent" number directly in your README's image URL any time —
// no script to re-run, no file to regenerate, no git push needed.

export default function handler(req, res) {
  const { label = "SKILL", percent = "0", color, width = "410", segments = "24" } = req.query;

  const pct = Math.max(0, Math.min(100, parseInt(percent, 10) || 0));
  const w = parseInt(width, 10) || 410;
  const segCount = parseInt(segments, 10) || 24;
  const h = 70;

  // Auto pick a color on the deep-sky-blue -> light-green gradient
  // if no explicit color was passed in the URL.
  const barColor = color ? `#${color.replace("#", "")}` : gradientColor(pct);

  const filled = Math.round((segCount * pct) / 100);
  const segW = (w - 40) / segCount;
  const gap = 3;

  let segsSvg = "";
  for (let i = 0; i < segCount; i++) {
    const x = 20 + i * segW;
    const isFilled = i < filled;
    const fill = isFilled ? barColor : "#0a1a1f";
    const stroke = isFilled ? barColor : "#123038";
    const opacity = isFilled ? "1" : "0.5";
    segsSvg += `<rect x="${x.toFixed(1)}" y="34" width="${(segW - gap).toFixed(1)}" height="14" fill="${fill}" stroke="${stroke}" stroke-width="0.6" opacity="${opacity}" rx="1.5"/>`;
  }

  const corner = 14;
  const svg = `<svg width="${w}" height="${h}" viewBox="0 0 ${w} ${h}" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <filter id="glow" x="-50%" y="-50%" width="200%" height="200%">
      <feGaussianBlur stdDeviation="1.6" result="blur"/>
      <feMerge><feMergeNode in="blur"/><feMergeNode in="SourceGraphic"/></feMerge>
    </filter>
  </defs>
  <rect x="1" y="1" width="${w - 2}" height="${h - 2}" rx="6" fill="#050A0F" stroke="${barColor}" stroke-width="1" opacity="0.55"/>
  <path d="M6 ${corner} V6 H${corner}" fill="none" stroke="${barColor}" stroke-width="2" filter="url(#glow)"/>
  <path d="M${w - corner} 6 H${w - 6} V${corner}" fill="none" stroke="${barColor}" stroke-width="2" filter="url(#glow)"/>
  <path d="M6 ${h - corner} V${h - 6} H${corner}" fill="none" stroke="${barColor}" stroke-width="2" filter="url(#glow)"/>
  <path d="M${w - corner} ${h - 6} H${w - 6} V${h - corner}" fill="none" stroke="${barColor}" stroke-width="2" filter="url(#glow)"/>
  <text x="20" y="20" font-family="Consolas, 'Courier New', monospace" font-size="11" letter-spacing="1.5" fill="#C9D1D9">${escapeXml(label.toUpperCase())}</text>
  <text x="${w - 20}" y="20" font-family="Consolas, 'Courier New', monospace" font-size="13" font-weight="bold" fill="${barColor}" text-anchor="end" filter="url(#glow)">${pct}%</text>
  ${segsSvg}
</svg>`;

  res.setHeader("Content-Type", "image/svg+xml");
  // Always fetch fresh - so edits to the URL show up immediately, no caching lag.
  res.setHeader("Cache-Control", "no-cache, no-store, must-revalidate");
  res.status(200).send(svg);
}

function gradientColor(pct) {
  const stops = [
    { p: 0, c: [255, 23, 68] }, // Neon Red
    { p: 25, c: [255, 145, 0] }, // Orange
    { p: 50, c: [212, 255, 0] }, // Lime
    { p: 75, c: [77, 255, 136] }, // Light Green
    { p: 100, c: [0, 191, 255] }, // Deep Sky Blue
  ];

  let start = stops[0];
  let end = stops[stops.length - 1];

  for (let i = 0; i < stops.length - 1; i++) {
    if (pct >= stops[i].p && pct <= stops[i + 1].p) {
      start = stops[i];
      end = stops[i + 1];
      break;
    }
  }

  const t = (pct - start.p) / (end.p - start.p);

  const r = Math.round(start.c[0] + t * (end.c[0] - start.c[0]));
  const g = Math.round(start.c[1] + t * (end.c[1] - start.c[1]));
  const b = Math.round(start.c[2] + t * (end.c[2] - start.c[2]));

  const hex = (n) => n.toString(16).padStart(2, "0").toUpperCase();

  return `#${hex(r)}${hex(g)}${hex(b)}`;
}

function escapeXml(str) {
  return str.replace(
    /[<>&'"]/g,
    (c) =>
      ({
        "<": "&lt;",
        ">": "&gt;",
        "&": "&amp;",
        "'": "&apos;",
        '"': "&quot;",
      })[c],
  );
}
