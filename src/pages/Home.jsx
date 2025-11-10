import { useState } from "react";
import { useSelector } from "react-redux";
import BookCard from "../components/BookCard";
import "../styles/Home.css";

export default function Home() {
  const books = useSelector(state => state.books.books);
  const categories = ["All", "Fiction", "Non-Fiction", "Sci-Fi"];
  const [selectedCategory, setSelectedCategory] = useState("All");

  const filteredBooks = selectedCategory === "All"
    ? books
    : books.filter(book => book.category === selectedCategory);

  return (
    <div className="home">
      <h2>Welcome to the Online Library</h2>
      <div className="categories">
        {categories.map(cat => (
          <div
            key={cat}
            className={`category ${selectedCategory === cat ? "active" : ""}`}
            onClick={() => setSelectedCategory(cat)}
          >
            {cat}
          </div>
        ))}
      </div>
      <div className="book-list">
        {filteredBooks.length ? filteredBooks.map(book => (
          <BookCard key={book.id} book={book} />
        )) : <p>No books found.</p>}
      </div>
    </div>
  );
}
