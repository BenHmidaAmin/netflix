import React, { useEffect, useState } from "react";

const links = [
  ["Home", "#home"], ["Trending", "#trending"], ["Top 10", "#top10"],
  ["My List", "#mylist"], ["Genres", "#genres"], ["Plans", "#plans"], ["FAQ", "#faq"],
];

function Navbarr({ text, settext, listCount }) {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 30);
    on();
    window.addEventListener("scroll", on);
    return () => window.removeEventListener("scroll", on);
  }, []);

  return (
    <nav className={"navbar" + (scrolled ? " scrolled" : "")}>
      <div className="navbar-left">
        <button className="hamburger" aria-label="Menu" onClick={() => setOpen(!open)}>☰</button>
        <a href="#home" className="logo">NETFLIX</a>
        <ul className={"nav-links" + (open ? " open" : "")}>
          {links.map(([l, h]) => (
            <li key={l}><a href={h} onClick={() => setOpen(false)}>{l}{l === "My List" && listCount > 0 ? ` (${listCount})` : ""}</a></li>
          ))}
        </ul>
      </div>
      <div className="navbar-right">
        <div className="search-wrapper">
          <svg className="search-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <circle cx="11" cy="11" r="8" /><line x1="21" y1="21" x2="16.65" y2="16.65" />
          </svg>
          <input type="text" aria-label="Search movies" className="search-input" placeholder="Titles, genres…" value={text} onChange={(e) => settext(e.target.value)} />
        </div>
        <div className="avatar" title="Amin">A</div>
      </div>
    </nav>
  );
}
export default Navbarr;
