import React from "react";
import Addmovie from "./Addmovie";

function Main({ genres, onAdd }) {
  return (
    <header className="hero-container" id="home">
      <div className="hero-section">
        <div className="hero-badge"><span className="badge-n">N</span><span>Series</span></div>
        <h1 className="hero-title">Stranger Things</h1>
        <div className="hero-meta"><span className="match">98% Match</span><span>2016</span><span className="tag">16+</span><span>5 Seasons</span></div>
        <p className="hero-description">
          When a young boy vanishes, a small town uncovers a mystery involving secret experiments,
          terrifying supernatural forces and one strange little girl.
        </p>
        <div className="hero-buttons">
          <a className="btn-play" href="https://www.youtube.com/results?search_query=Stranger+Things+official+trailer" target="_blank" rel="noreferrer">▶ Play</a>
          <a className="btn-info" href="#trending">ⓘ More Info</a>
          <Addmovie genres={genres} onAdd={onAdd} />
        </div>
      </div>
    </header>
  );
}
export default Main;
