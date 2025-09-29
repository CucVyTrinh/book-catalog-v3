import React, { useEffect, useState } from "react";

const DEFAULT_ISBNS = ["9781484289822", "9781837630516"];

function BookCard({ book }) {
  return (
    <div
      style={{
        width: "220px",
        height: "320px",
        borderRadius: "16px",
        padding: "16px",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        alignItems: "center",
        background: "#fdf6f0",
        boxShadow: "0 4px 8px rgba(0,0,0,0.08)",
        transition: "transform 0.2s",
      }}
      onMouseEnter={(e) => (e.currentTarget.style.transform = "scale(1.05)")}
      onMouseLeave={(e) => (e.currentTarget.style.transform = "scale(1)")}
    >
      <img
        src={book.image}
        alt={book.title}
        style={{ maxWidth: "100%", maxHeight: "140px", objectFit: "contain" }}
      />
      <div style={{ textAlign: "center", flex: 1 }}>
        <h3 style={{ fontSize: "15px", fontWeight: "bold", color: "#6b4226" }}>
          {book.title}
        </h3>
        <p style={{ fontSize: "13px", color: "#8b6f47" }}>{book.authors}</p>
      </div>
      <a
        href={book.url}
        target="_blank"
        rel="noopener noreferrer"
        style={{
          fontSize: "13px",
          background: "#b08968",
          color: "white",
          padding: "6px 10px",
          borderRadius: "8px",
          textDecoration: "none",
        }}
      >
        View details
      </a>
    </div>
  );
}

export default function App() {
  const [books, setBooks] = useState([]);

  async function fetchBookByIsbn(isbn) {
    const res = await fetch(`https://api.itbook.store/1.0/books/${isbn}`);
    return await res.json();
  }

  useEffect(() => {
    async function loadBooks() {
      const results = await Promise.all(
        DEFAULT_ISBNS.map((i) => fetchBookByIsbn(i))
      );
      setBooks(results);
    }
    loadBooks();
  }, []);

  async function handleAddClick() {
    const isbn = prompt("Enter ISBN13 to add:");
    if (!isbn) return;
    try {
      const book = await fetchBookByIsbn(isbn);
      setBooks((prev) => [...prev, book]);
    } catch {
      alert("Failed to fetch book. Check ISBN!");
    }
  }

  return (
    <div
      style={{
        fontFamily: "'Poppins', sans-serif",
        minHeight: "100vh",
        display: "flex",
        flexDirection: "column",
        background: "linear-gradient(to bottom, #faf3e0, #fff)",
      }}
    >
      {/* Header */}
      <header
        style={{
          padding: "24px",
          background: "#a97155",
          color: "white",
          textAlign: "center",
          borderBottomLeftRadius: "20px",
          borderBottomRightRadius: "20px",
          boxShadow: "0 4px 6px rgba(0,0,0,0.1)",
        }}
      >
        <h1 style={{ margin: 0, fontSize: "28px" }}>Vy’s Book Catalog 🫶🏼🐹</h1>
      </header>

      {/* Content */}
      <main style={{ flex: 1, padding: "30px" }}>
        <div style={{ display: "flex", gap: "24px" }}>
          {books.map((book) => (
            <BookCard key={book.isbn13} book={book} />
          ))}

          {/* Add button */}
          <div
            style={{
              width: "220px",
              height: "320px",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              border: "3px dashed #d4a373",
              borderRadius: "16px",
              cursor: "pointer",
              background: "#f9efe7",
              color: "#8c5c3a",
              fontSize: "20px",
              fontWeight: "bold",
              boxShadow: "0 4px 8px rgba(0,0,0,0.1)",
            }}
            onClick={handleAddClick}
          >
            + Add
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer
        style={{
          textAlign: "center",
          padding: "12px",
          fontSize: "13px",
          background: "#d4a373",
          color: "#fff",
          borderTopLeftRadius: "20px",
          borderTopRightRadius: "20px",
        }}
      >
        © {new Date().getFullYear()} Vy’s Book Catalog 🫶🏼🐹
      </footer>
    </div>
  );
}
