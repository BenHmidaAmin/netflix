import React from "react";
import Stars from "./Stars";
import usePoster from "../utils/usePoster";

export default function MovieCard({ movie, onOpen, inList, onToggle, rank }) {
  const { src: poster, onError } = usePoster(movie);
  return (
    <article className={"movie-card" + (rank ? " ranked" : "")}>
      {rank && <span className="rank">{rank}</span>}
      <div
        className="poster-box"
        role="button"
        tabIndex={0}
        aria-label={`Details for ${movie.name}`}
        onClick={() => onOpen(movie)}
        onKeyDown={(e) => e.key === "Enter" && onOpen(movie)}
      >
        <img
          src={poster}
          alt={movie.name}
          className="movie-poster"
          loading="lazy"
          onError={onError}
        />
        <div className="movie-info">
          <h3 className="movie-title">{movie.name}</h3>
          <div className="movie-meta">{movie.year} · {movie.genre}</div>
          <Stars value={movie.rating} size={16} />
          <button
            className={"round-btn" + (inList ? " active" : "")}
            aria-label={inList ? "Remove from My List" : "Add to My List"}
            onClick={(e) => { e.stopPropagation(); onToggle(movie.id); }}
          >
            {inList ? "✓" : "+"}
          </button>
        </div>
      </div>
    </article>
  );
}
