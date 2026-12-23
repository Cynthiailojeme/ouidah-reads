import { useState, useEffect } from "react";

const MEMBER_ID = 1;

function App() {
  const [books, setBooks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");

  const loadBooks = () => {
    fetch("http://localhost:8000/api/books/")
      .then((res) => {
        if (!res.ok) throw new Error("Server replied " + res.status);
        return res.json();
      })
      .then((data) => {
        setBooks(data.books);
        setLoading(false);
      })
      .catch(() => {
        setError("Could not load books. Is Django running?");
        setLoading(false);
      });
  };

  useEffect(() => {
    loadBooks();
  }, []);

  const borrowBook = (bookId) => {
    fetch("http://localhost:8000/api/borrow/", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ member_id: MEMBER_ID, book_id: bookId }),
    })
      .then((res) => res.json())
      .then((data) => {
        setMessage(data.message);
        loadBooks();
      })
      .catch(() => setMessage("Could not borrow the book."));
  };

  if (loading) return <p className="status-text">Loading books...</p>;
  if (error) return <p className="status-text">{error}</p>;

  return (
    <div className="app">
      <h1>Ouidah Reads</h1>
      <p className="subtitle">Pick a book and borrow it.</p>
      {message && <p className="message">{message}</p>}
      {books.map((b) => (
        <div className="book" key={b.id}>
          <div>
            <h2>{b.title}</h2>
            <p>{b.author}</p>
          </div>
          <div className="book-actions">
            <span className={b.available ? "badge available" : "badge on-loan"}>
              {b.available ? "Available" : "On loan"}
            </span>
            {b.available && (
              <button className="borrow-btn" onClick={() => borrowBook(b.id)}>
                Borrow
              </button>
            )}
          </div>
        </div>
      ))}
    </div>
  );
}

export default App;
