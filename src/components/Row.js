import React, { useRef } from "react";

export default function Row({ id, title, children }) {
  const ref = useRef(null);
  const go = (d) =>
    ref.current.scrollBy({ left: d * ref.current.clientWidth * 0.8, behavior: "smooth" });
  return (
    <section className="row-section" id={id}>
      <h2 className="row-title">{title}</h2>
      <div className="row-wrap">
        <button className="carousel-btn left" aria-label="Scroll left" onClick={() => go(-1)}>‹</button>
        <div className="movies-list" ref={ref}>{children}</div>
        <button className="carousel-btn right" aria-label="Scroll right" onClick={() => go(1)}>›</button>
      </div>
    </section>
  );
}
