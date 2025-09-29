import React, { useState } from "react";
import Book from "./components/Book";
import dataJSON from "./data/books.json";

export default function App() {
  const [books, setBooks] = useState(dataJSON);
  const [showModal, setShowModal] = useState(false);
  const [form, setForm] = useState({
    title: "",
    author: "",
    publisher: "",
    year: "",
    language: "",
    pages: "",
  });

  const handleRemove = (isbn13) => {
    setBooks((prev) => prev.filter((book) => book.isbn13 !== isbn13));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setShowModal(false); // just close modal, do nothing else for now
  };

  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        minHeight: "100vh",
        fontFamily: "'Poppins', sans-serif",
        background: "linear-gradient(to bottom, #faf3e0, #fff)",
      }}
    >
      {/* Header */}
      <header
        style={{
          padding: "50px",
          background: "#a97155",
          color: "white",
          textAlign: "center",
          borderBottomLeftRadius: "20px",
          borderBottomRightRadius: "20px",
          boxShadow: "0 4px 6px rgba(0,0,0,0.1)",
        }}
      >
        <h1 style={{ margin: 0, fontSize: "30px" }}>Vy’s Book Catalog 🫶🏼🐹</h1>
      </header>

      {/* Content */}
      <main style={{ flex: 1, padding: "30px" }}>
        <div style={{ display: "grid", gridTemplateColumns: "250px 1fr", gap: "12px" }}>
          {/* Add button */}
          <div
            style={{
              width: "250px",
              height: "360px",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              border: "3px dashed #d4a373",
              borderRadius: "16px",
              cursor: "pointer",
              background: "#f9efe7",
              color: "#8c5c3a",
              fontSize: "22px",
              fontWeight: "bold",
              boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
            }}
            onClick={() => setShowModal(true)}
          >
            + Add
          </div>

          {/* Books */}
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))",
              gap: "12px",
            }}
          >
            {books.map((book) => (
              <Book key={book.isbn13} book={book} onRemove={handleRemove} />
            ))}
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer
        style={{
          textAlign: "center",
          padding: "50px",
          fontSize: "20px",
          background: "#d4a373",
          color: "#fff",
          borderTopLeftRadius: "20px",
          borderTopRightRadius: "20px",
          marginTop: "auto",
        }}
      >
        © {new Date().getFullYear()} Vy’s Book Catalog 🫶🏼🐹
      </footer>

      {/* Modal */}
      {showModal && (
        <div
          onClick={() => setShowModal(false)}
          style={{
            position: "fixed",
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            background: "rgba(0,0,0,0.5)",
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            zIndex: 100,
          }}
        >
          <form
  onClick={(e) => e.stopPropagation()}
  onSubmit={handleSubmit}
  style={{
    background: "#fff",
    padding: "40px",
    borderRadius: "20px",
    display: "flex",
    flexDirection: "column",
    gap: "18px",
    minWidth: "450px", // bigger width
    maxWidth: "90vw",
    boxShadow: "0 8px 20px rgba(0,0,0,0.3)",
  }}
>
  <h2 style={{ fontSize: "24px", marginBottom: "10px" }}>Add New Book</h2>
  <input
    placeholder="Title"
    value={form.title}
    onChange={(e) => setForm({ ...form, title: e.target.value })}
    required
    style={{ padding: "10px", fontSize: "16px", borderRadius: "8px" }}
  />
  ...
  <button
    type="submit"
    style={{
      padding: "12px",
      fontSize: "16px",
      background: "#b08968",
      color: "white",
      border: "none",
      borderRadius: "10px",
      cursor: "pointer",
      marginTop: "10px",
    }}
  >
    Submit
  </button>
</form>
        </div>
      )}
    </div>
  );
}
