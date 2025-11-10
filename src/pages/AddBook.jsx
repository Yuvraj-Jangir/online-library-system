import { useState } from "react";
import { useDispatch } from "react-redux";
import { addBook } from "../redux/bookSlice";
import { useNavigate } from "react-router-dom";
import "../styles/AddBook.css";

export default function AddBook() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const [form, setForm] = useState({ title: "", author: "", category: "", description: "", rating: "" });
  const [error, setError] = useState("");

  const handleChange = (e) => setForm({...form, [e.target.name]: e.target.value});

  const handleSubmit = (e) => {
    e.preventDefault();
    if(!form.title || !form.author || !form.category || !form.description || !form.rating) {
      setError("All fields are required");
      return;
    }
    dispatch(addBook({ ...form, id: Date.now(), rating: parseInt(form.rating) }));
    navigate("/books");
  };

  return (
    <div className="add-book">
      <h2>Add a New Book</h2>
      {error && <p className="error">{error}</p>}
      <form onSubmit={handleSubmit}>
        <input name="title" placeholder="Title" value={form.title} onChange={handleChange} />
        <input name="author" placeholder="Author" value={form.author} onChange={handleChange} />
        <input name="category" placeholder="Category" value={form.category} onChange={handleChange} />
        <textarea name="description" placeholder="Description" value={form.description} onChange={handleChange}></textarea>
        <input type="number" name="rating" placeholder="Rating" value={form.rating} onChange={handleChange} min="1" max="5" />
        <button type="submit">Add Book</button>
      </form>
    </div>
  );
}
