import React, { useEffect, useState } from "react";

const plans = [
  { name: "Mobile", price: "6.99", q: "480p", screens: "1 screen", feats: ["Phone & tablet only", "Downloads", "Cancel anytime"] },
  { name: "Standard", price: "15.49", q: "1080p Full HD", screens: "2 screens", feats: ["All devices", "Downloads", "No ads"], pop: true },
  { name: "Premium", price: "22.99", q: "4K + HDR", screens: "4 screens", feats: ["All devices", "Spatial audio", "No ads"] },
];

export function Plans() {
  return (
    <section className="section" id="plans">
      <h2 className="row-title">Choose your plan</h2>
      <p className="muted">Sample prices for this demo project.</p>
      <div className="plans">
        {plans.map((p) => (
          <div key={p.name} className={"plan" + (p.pop ? " popular" : "")}>
            {p.pop && <span className="pop-badge">Most popular</span>}
            <h3>{p.name}</h3>
            <div className="price">${p.price}<small>/mo</small></div>
            <div className="muted">{p.q} · {p.screens}</div>
            <ul>{p.feats.map((f) => <li key={f}>✓ {f}</li>)}</ul>
            <button className="btn-red">Get {p.name}</button>
          </div>
        ))}
      </div>
    </section>
  );
}

const faqs = [
  ["What is this site?", "A Netflix-inspired movie app built with React. You can browse, search, rate-filter, save favourites and add your own movies."],
  ["Where is my list saved?", "In your browser (localStorage), so your list and added movies are still there when you come back."],
  ["Can I add my own movies?", "Yes — use the “Add a Movie” button in the hero. Movies you add can also be deleted from their details window."],
  ["Is this the real Netflix?", "No. It is a demo project and is not affiliated with Netflix."],
  ["How do I filter movies?", "Use the search bar, the genre chips and the star filter. Click the same star again to clear it."],
];

export function Faq() {
  const [open, setOpen] = useState(0);
  return (
    <section className="section" id="faq">
      <h2 className="row-title">Frequently Asked Questions</h2>
      <div className="faq">
        {faqs.map(([q, a], i) => (
          <div key={q} className="faq-item">
            <button className="faq-q" aria-expanded={open === i} onClick={() => setOpen(open === i ? -1 : i)}>
              {q}<span>{open === i ? "−" : "+"}</span>
            </button>
            {open === i && <div className="faq-a">{a}</div>}
          </div>
        ))}
      </div>
    </section>
  );
}

export function Stats({ total, genres, avg, listCount }) {
  const items = [
    [total, "Movies in catalog"],
    [genres, "Genres to explore"],
    [avg, "Average rating"],
    [listCount, "In your list"],
  ];
  return (
    <section className="stats">
      {items.map(([n, l]) => (
        <div key={l} className="stat"><strong>{n}</strong><span>{l}</span></div>
      ))}
    </section>
  );
}

const icons = { Action: "💥", "Sci-Fi": "🚀", Thriller: "🔪", Drama: "🎭", Comedy: "😂", Mystery: "🕵️", Romance: "💞", Animation: "🎨" };

export function GenreBrowse({ movies, genres, onPick }) {
  return (
    <section className="section" id="genres">
      <h2 className="row-title">Browse by genre</h2>
      <p className="muted">Pick a genre to jump straight to its movies.</p>
      <div className="genre-grid">
        {genres.map((g) => (
          <button key={g} className="genre-tile" onClick={() => { onPick(g); document.getElementById("movies")?.scrollIntoView({ behavior: "smooth" }); }}>
            <span className="genre-icon">{icons[g] || "🎬"}</span>
            <strong>{g}</strong>
            <small>{movies.filter((m) => m.genre === g).length} titles</small>
          </button>
        ))}
      </div>
    </section>
  );
}

const features = [
  ["📺", "Watch everywhere", "Stream on your TV, laptop, phone and tablet."],
  ["⬇️", "Download & go", "Save your favourites and watch offline."],
  ["👨‍👩‍👧", "Profiles for kids", "A safe space made just for children, included."],
  ["🔔", "New every week", "Fresh movies and series added constantly."],
];

export function Features() {
  return (
    <section className="section" id="features">
      <h2 className="row-title">More reasons to join</h2>
      <div className="features">
        {features.map(([i, t, d]) => (
          <div key={t} className="feature"><span>{i}</span><h3>{t}</h3><p>{d}</p></div>
        ))}
      </div>
    </section>
  );
}

const reviews = [
  ["Sarah K.", "S", "I found my next favourite movie in minutes. The My List feature is brilliant.", 5],
  ["David O.", "D", "Clean, fast and the filters make browsing so easy. Love the dark design.", 4.5],
  ["Amara N.", "A", "Adding my own movies is a great touch. It feels like a real streaming app.", 5],
];

export function Testimonials() {
  return (
    <section className="section" id="reviews">
      <h2 className="row-title">What viewers say</h2>
      <p className="muted">Sample reviews written for this demo project.</p>
      <div className="reviews">
        {reviews.map(([n, a, t, r]) => (
          <figure key={n} className="review">
            <div className="stars-row">{"★".repeat(Math.round(r))}</div>
            <blockquote>“{t}”</blockquote>
            <figcaption><span className="avatar">{a}</span>{n}</figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
}

export function Newsletter() {
  const [email, setEmail] = useState("");
  const [msg, setMsg] = useState({ ok: false, text: "" });
  const submit = (e) => {
    e.preventDefault();
    if (!/^\S+@\S+\.\S+$/.test(email)) return setMsg({ ok: false, text: "Please enter a valid email address." });
    setMsg({ ok: true, text: "Thanks for subscribing! (demo only — nothing was sent)" });
    setEmail("");
  };
  return (
    <section className="section" id="newsletter">
      <div className="newsletter">
        <h2>Ready to watch? Stay in the loop.</h2>
        <p>Get new releases and picks in your inbox.</p>
        <form onSubmit={submit} noValidate>
          <input type="email" aria-label="Email address" placeholder="Email address" value={email} onChange={(e) => setEmail(e.target.value)} />
          <button className="btn-red" type="submit">Subscribe</button>
        </form>
        {msg.text && <p className={msg.ok ? "ok-msg" : "form-error"} role="status">{msg.text}</p>}
      </div>
    </section>
  );
}

export function BackToTop() {
  const [show, setShow] = useState(false);
  useEffect(() => {
    const on = () => setShow(window.scrollY > 600);
    window.addEventListener("scroll", on);
    return () => window.removeEventListener("scroll", on);
  }, []);
  if (!show) return null;
  return <button className="to-top" aria-label="Back to top" onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}>↑</button>;
}

const cols = [
  ["Browse", [["Home", "#home"], ["Trending", "#trending"], ["Top 10", "#top10"], ["My List", "#mylist"]]],
  ["Explore", [["Genres", "#genres"], ["Features", "#features"], ["Reviews", "#reviews"]]],
  ["Help", [["Plans", "#plans"], ["FAQ", "#faq"], ["Newsletter", "#newsletter"]]],
];

export function Footer() {
  return (
    <footer className="footer">
      <div className="footer-cols">
        <div className="footer-brand">
          <a href="#home" className="logo">NETFLIX</a>
          <p className="muted">A Netflix-inspired movie app built with React.</p>
          <div className="socials">
            {["𝕏", "f", "in", "▶"].map((x) => <span key={x} aria-hidden="true">{x}</span>)}
          </div>
        </div>
        {cols.map(([t, ls]) => (
          <div key={t}><h4>{t}</h4>{ls.map(([l, h]) => <a key={l} href={h}>{l}</a>)}</div>
        ))}
      </div>
    </footer>
  );
}
