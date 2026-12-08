import React from "react";
import Modal from "react-bootstrap/Modal";
import Stars from "./Stars";
import usePoster from "../utils/usePoster";

function MoreItem({ m, onOpen }) {
  const { src, onError } = usePoster(m);
  return (
    <div className="more-item" onClick={() => onOpen(m)}>
      <img src={src} alt={m.name} loading="lazy" onError={onError} />
      <div><strong>{m.name}</strong><span>{m.year}</span></div>
    </div>
  );
}

export default function Details({ movie, movies, inList, onToggle, onClose, onOpen, onDelete, isCustom }) {
  const { src: poster } = usePoster(movie);
  if (!movie) return null;
  const more = movies.filter((m) => m.genre === movie.genre && m.id !== movie.id).slice(0, 4);
  const trailer = `https://www.youtube.com/results?search_query=${encodeURIComponent(movie.name + " " + movie.year + " official trailer")}`;
  return (
    <Modal show onHide={onClose} size="lg" centered contentClassName="dark-modal">
      <div className="details-hero" style={{ backgroundImage: `linear-gradient(to top,#181818,transparent 60%),url("${poster}")` }}>
        <button className="close-x" aria-label="Close" onClick={onClose}>✕</button>
        <div className="details-hero-text">
          <h2>{movie.name}</h2>
          <div className="details-actions">
            <a className="btn-play" href={trailer} target="_blank" rel="noreferrer">▶ Watch trailer</a>
            <button className={"round-btn big" + (inList ? " active" : "")} onClick={() => onToggle(movie.id)} aria-label="Toggle My List">{inList ? "✓" : "+"}</button>
          </div>
        </div>
      </div>
      <div className="details-body">
        <div className="details-meta">
          <span className="match">{Math.round(movie.rating * 20)}% Match</span>
          <span>{movie.year}</span><span className="tag">HD</span><span className="tag">{movie.genre}</span>
          <Stars value={movie.rating} size={18} />
        </div>
        <p>{movie.description}</p>
        {isCustom && <button className="link-danger" onClick={() => onDelete(movie.id)}>Delete this movie</button>}
        {more.length > 0 && (
          <>
            <h3 className="more-title">More like this</h3>
            <div className="more-grid">
              {more.map((m) => <MoreItem key={m.id} m={m} onOpen={onOpen} />)}
            </div>
          </>
        )}
      </div>
    </Modal>
  );
}
