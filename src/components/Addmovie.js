import React, { useState } from "react";
import Button from "react-bootstrap/Button";
import Modal from "react-bootstrap/Modal";
import Form from "react-bootstrap/Form";

const empty = { name: "", posterUrl: "", description: "", genre: "Drama", year: new Date().getFullYear(), rating: 3 };

function Addmovie({ genres, onAdd }) {
  const [show, setShow] = useState(false);
  const [m, setM] = useState(empty);
  const [err, setErr] = useState("");
  const set = (k) => (e) => setM({ ...m, [k]: e.target.value });
  const close = () => { setShow(false); setErr(""); };

  const save = (e) => {
    e.preventDefault();
    const rating = parseFloat(m.rating);
    if (!m.name.trim()) return setErr("Please enter a movie name.");
    if (isNaN(rating) || rating < 0 || rating > 5) return setErr("Rating must be between 0 and 5.");
    onAdd({ ...m, id: Date.now(), name: m.name.trim(), rating, year: Number(m.year) || new Date().getFullYear(), custom: true });
    setM(empty);
    close();
  };

  return (
    <>
      <Button className="btn-list" onClick={() => setShow(true)}>+ Add a Movie</Button>
      <Modal show={show} onHide={close} centered contentClassName="dark-modal">
        <Form onSubmit={save} noValidate>
          <Modal.Header closeButton closeVariant="white"><Modal.Title>Add a new movie</Modal.Title></Modal.Header>
          <Modal.Body>
            {err && <div className="form-error">{err}</div>}
            <Form.Group className="mb-3" controlId="mv-name"><Form.Label>Name</Form.Label>
              <Form.Control value={m.name} onChange={set("name")} placeholder="Movie name" /></Form.Group>
            <Form.Group className="mb-3" controlId="mv-img"><Form.Label>Poster URL</Form.Label>
              <Form.Control value={m.posterUrl} onChange={set("posterUrl")} placeholder="https://… (optional)" /></Form.Group>
            <Form.Group className="mb-3" controlId="mv-desc"><Form.Label>Description</Form.Label>
              <Form.Control as="textarea" rows={3} value={m.description} onChange={set("description")} placeholder="What is it about?" /></Form.Group>
            <div className="row g-3">
              <Form.Group className="col-4" controlId="mv-genre"><Form.Label>Genre</Form.Label>
                <Form.Select value={m.genre} onChange={set("genre")}>{genres.map((g) => <option key={g}>{g}</option>)}</Form.Select></Form.Group>
              <Form.Group className="col-4" controlId="mv-year"><Form.Label>Year</Form.Label>
                <Form.Control type="number" value={m.year} onChange={set("year")} /></Form.Group>
              <Form.Group className="col-4" controlId="mv-rate"><Form.Label>Rating (0–5)</Form.Label>
                <Form.Control type="number" step="0.1" min="0" max="5" value={m.rating} onChange={set("rating")} /></Form.Group>
            </div>
          </Modal.Body>
          <Modal.Footer>
            <Button variant="secondary" onClick={close}>Cancel</Button>
            <Button type="submit" className="btn-red">Save movie</Button>
          </Modal.Footer>
        </Form>
      </Modal>
    </>
  );
}
export default Addmovie;
