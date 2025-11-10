import { useParams } from "react-router-dom";
import { useSelector } from "react-redux";
import { useState } from "react";
import BookCard from "../components/BookCard";
import SearchBar from "../components/SearchBar";
import "../styles/BrowseBooks.css";

export default function BrowseBooks() {
  const { category } = useParams();
  const books = useSelector(state => state.books.books);
  const [searchTerm, setSearchTerm] = useState("");

  const filteredBooks = books
    .filter(book => !category || book.category === category)
    .filter(book => book.title.toLowerCase().includes(searchTerm.toLowerCase()) || book.author.toLowerCase().includes(searchTerm.toLowerCase()));

  return (
    <div className="browse-books">
      <h2>{category ? category : "All"} Books</h2>
      <SearchBar searchTerm={searchTerm} setSearchTerm={setSearchTerm} />
      <div className="book-list">
        {filteredBooks.length ? filteredBooks.map(book => <BookCard key={book.id} book={book} />) : <p>No books found.</p>}
      </div>
    </div>
  );
}
