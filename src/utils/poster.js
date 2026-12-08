// Generates a good-looking poster (SVG data URI) for any movie without a working image.
const esc = (s) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/'/g, "&apos;");

const wrap = (title, max = 13) => {
  const lines = [];
  let cur = "";
  title.split(" ").forEach((w) => {
    if ((cur + " " + w).trim().length > max && cur) { lines.push(cur); cur = w; }
    else cur = (cur + " " + w).trim();
  });
  if (cur) lines.push(cur);
  return lines.slice(0, 4);
};

export function getPoster(movie) {
  const hue = ((Number(movie.id) || 1) * 47) % 360;
  const lines = wrap(movie.name);
  const start = 205 - (lines.length - 1) * 22;
  const text = lines
    .map((l, i) => `<text x='150' y='${start + i * 44}' font-size='34' font-family='Georgia,serif' font-weight='700' fill='#fff' text-anchor='middle'>${esc(l)}</text>`)
    .join("");
  const svg = `<svg xmlns='http://www.w3.org/2000/svg' width='300' height='450'><defs><linearGradient id='g' x1='0' y1='0' x2='1' y2='1'><stop offset='0' stop-color='hsl(${hue},65%,28%)'/><stop offset='1' stop-color='hsl(${(hue + 40) % 360},50%,8%)'/></linearGradient></defs><rect width='300' height='450' fill='url(#g)'/><text x='150' y='90' font-size='44' text-anchor='middle'>🎬</text>${text}<text x='150' y='415' font-size='15' font-family='Arial' fill='#ddd' text-anchor='middle' letter-spacing='3'>${esc(movie.genre.toUpperCase())} · ${movie.year}</text></svg>`;
  return "data:image/svg+xml," + encodeURIComponent(svg);
}
