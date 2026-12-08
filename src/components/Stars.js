import React from "react";

// Lightweight star rating (supports partial fill). Pass onChange to make it clickable.
export default function Stars({ value = 0, onChange, size = 18 }) {
  return (
    <span className="stars" role="img" aria-label={`${value} out of 5 stars`}>
      {[1, 2, 3, 4, 5].map((i) => {
        const fill = Math.max(0, Math.min(1, value - (i - 1))) * 100;
        const props = {
          key: i,
          className: "star",
          style: { fontSize: size, "--fill": `${fill}%` },
        };
        return onChange ? (
          <button type="button" aria-label={`${i} stars`} onClick={(e) => { e.stopPropagation(); onChange(value === i ? 0 : i); }} {...props}>★</button>
        ) : (
          <span {...props}>★</span>
        );
      })}
    </span>
  );
}
