import { useEffect, useState } from "react";
import { getPoster } from "./poster";

// Poster chain: movie.posterUrl -> cached/auto lookup (iTunes Search, no key) -> generated poster.
const KEY = "posterCache";
const read = () => { try { return JSON.parse(localStorage.getItem(KEY)) || {}; } catch { return {}; } };
const write = (c) => { try { localStorage.setItem(KEY, JSON.stringify(c)); } catch {} };
const pending = {};
const norm = (s) => s.toLowerCase().replace(/[^a-z0-9]/g, "");

function lookup(movie) {
  const k = movie.name + "|" + movie.year;
  if (!pending[k]) {
    const url = "https://itunes.apple.com/search?media=movie&entity=movie&limit=5&term=" + encodeURIComponent(movie.name);
    pending[k] = fetch(url)
      .then((r) => r.json())
      .then((d) => {
        const list = d.results || [];
        const hit =
          list.find((x) => norm(x.trackName) === norm(movie.name) && String(x.releaseDate || "").startsWith(String(movie.year))) ||
          list.find((x) => norm(x.trackName) === norm(movie.name));
        return hit && hit.artworkUrl100 ? hit.artworkUrl100.replace("100x100bb", "600x900bb") : "";
      })
      .catch(() => "");
  }
  return pending[k];
}

// returns { src, onError } — spread onError onto the <img>
export default function usePoster(movie) {
  const key = movie ? movie.name + "|" + movie.year : "";
  const initial = movie ? movie.posterUrl || read()[key] || "" : "";
  const [src, setSrc] = useState(initial);
  const [failed, setFailed] = useState(false);
  const [giveUp, setGiveUp] = useState(false);

  useEffect(() => {
    setSrc(movie ? movie.posterUrl || read()[key] || "" : "");
    setFailed(false); setGiveUp(false);
    // eslint-disable-next-line
  }, [key, movie && movie.posterUrl]);

  useEffect(() => {
    if (!movie || giveUp) return;
    if (src && !failed) return;
    let alive = true;
    lookup(movie).then((u) => {
      if (!alive) return;
      if (u && u !== src) { const c = read(); c[key] = u; write(c); setSrc(u); setFailed(false); }
      else setGiveUp(true);
    });
    return () => { alive = false; };
    // eslint-disable-next-line
  }, [key, src, failed, giveUp]);

  const onError = () => { if (failed) setGiveUp(true); else setFailed(true); };
  return { src: !src || giveUp ? (movie ? getPoster(movie) : "") : src, onError: giveUp ? undefined : onError };
}
