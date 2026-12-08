import "bootstrap/dist/css/bootstrap.min.css";
import "./App.css";
import { useEffect, useMemo, useState } from "react";
import seed from "./data/movies";
import Navbarr from "./components/Navbarr";
import Main from "./components/Main";
import Row from "./components/Row";
import MovieCard from "./components/MovieCard";
import Details from "./components/Details";
import Stars from "./components/Stars";
import { Stats, GenreBrowse, Features, Testimonials, Newsletter, BackToTop, Plans, Faq, Footer } from "./components/Sections";

const load = (k, d) => {
  try { const v = JSON.parse(localStorage.getItem(k)); return v ?? d; } catch { return d; }
};

function App() {
  const [movies, setMovies] = useState(() => [...seed, ...load("movies", []).filter((m) => m.custom)]);
  const [myList, setMyList] = useState(() => load("myList", [1, 5]));
  const [text, settext] = useState("");
  const [rate, setrate] = useState(0);
  const [genre, setGenre] = useState("All");
  const [selectedId, setSelectedId] = useState(null);

  useEffect(() => { try { localStorage.setItem("movies", JSON.stringify(movies.filter((m) => m.custom))); } catch {} }, [movies]);
  useEffect(() => { try { localStorage.setItem("myList", JSON.stringify(myList)); } catch {} }, [myList]);

  const genres = useMemo(() => [...new Set(movies.map((m) => m.genre))].sort(), [movies]);
  const searching = text.trim() !== "" || rate > 0 || genre !== "All";
  const results = movies.filter(
    (m) =>
      (m.name.toLowerCase().includes(text.trim().toLowerCase()) || m.genre.toLowerCase().includes(text.trim().toLowerCase())) &&
      m.rating >= rate && (genre === "All" || m.genre === genre)
  );
  const top10 = [...movies].sort((a, b) => b.rating - a.rating).slice(0, 10);
  const trending = [...movies].reverse();
  const mine = movies.filter((m) => myList.includes(m.id));
  const selected = movies.find((m) => m.id === selectedId);

  const toggle = (id) => setMyList((l) => (l.includes(id) ? l.filter((x) => x !== id) : [...l, id]));
  const del = (id) => { setMovies((ms) => ms.filter((m) => m.id !== id)); setMyList((l) => l.filter((x) => x !== id)); setSelectedId(null); };
  const card = (m, rank) => (
    <MovieCard key={m.id} movie={m} rank={rank} inList={myList.includes(m.id)} onToggle={toggle} onOpen={(x) => setSelectedId(x.id)} />
  );

  return (
    <div>
      <Navbarr text={text} settext={settext} listCount={mine.length} />
      <Main genres={genres} onAdd={(m) => setMovies((ms) => [...ms, m])} />

      <div className="filters" id="movies">
        <div className="chips">
          {["All", ...genres].map((g) => (
            <button key={g} className={"chip" + (genre === g ? " active" : "")} onClick={() => setGenre(g)}>{g}</button>
          ))}
        </div>
        <div className="rate-filter"><span>Min rating</span><Stars value={rate} size={22} onChange={setrate} /></div>
      </div>

      {searching ? (
        <section className="section">
          <h2 className="row-title">Results ({results.length})</h2>
          {results.length ? (
            <div className="results-grid">{results.map((m) => card(m))}</div>
          ) : (
            <p className="muted">No movies match your filters.</p>
          )}
          <button className="btn-red" onClick={() => { settext(""); setrate(0); setGenre("All"); }}>Clear filters</button>
        </section>
      ) : (
        <>
          <Row id="trending" title="Trending Now">{trending.map((m) => card(m))}</Row>
          <Row id="top10" title="Top 10 Movies Today">{top10.map((m, i) => card(m, i + 1))}</Row>
          {mine.length ? (
            <Row id="mylist" title="My List">{mine.map((m) => card(m))}</Row>
          ) : (
            <section className="section" id="mylist">
              <h2 className="row-title">My List</h2>
              <p className="muted">Nothing here yet — press the + on any movie to save it.</p>
            </section>
          )}
          {genres.filter((g) => movies.filter((m) => m.genre === g).length >= 2).map((g) => (
            <Row key={g} id={"genre-" + g} title={g}>{movies.filter((m) => m.genre === g).map((m) => card(m))}</Row>
          ))}
        </>
      )}

      <Stats total={movies.length} genres={genres.length} listCount={mine.length}
        avg={movies.length ? (movies.reduce((s, m) => s + m.rating, 0) / movies.length).toFixed(1) : "0.0"} />
      <GenreBrowse movies={movies} genres={genres} onPick={setGenre} />
      <Features />
      <Testimonials />
      <Plans />
      <Faq />
      <Newsletter />
      <Footer />
      <BackToTop />

      <Details
        movie={selected} movies={movies} inList={selected && myList.includes(selected.id)}
        isCustom={selected && selected.custom} onToggle={toggle} onDelete={del}
        onClose={() => setSelectedId(null)} onOpen={(m) => setSelectedId(m.id)}
      />
    </div>
  );
}

export default App;
