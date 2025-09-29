import React from "react";
import Book from "./components/Book";
import data from "./data/books.json";
import "./App.css";

export default function App() {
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
          padding: "24px",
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
      <main
        style={{
          flex: 1,
          padding: "30px",
        }}
      >
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))",
            gap: "12px",
            justifyItems: "center",
            alignItems: "start",
            transition: "all 0.3s ease",
          }}
        >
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
              transition: "transform 0.2s ease",
            }}
            onClick={() => alert("Add book functionality")}
            onMouseEnter={(e) => (e.currentTarget.style.transform = "scale(1.05)")}
            onMouseLeave={(e) => (e.currentTarget.style.transform = "scale(1)")}
          >
            + Add
          </div>

          {/* Render books from JSON */}
          {data.map((book) => (
            <Book
              key={book.isbn13}
              title={book.title}
              price={book.price}
              image={book.image}
              url={book.url}
            />
          ))}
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
    </div>
  );
}
