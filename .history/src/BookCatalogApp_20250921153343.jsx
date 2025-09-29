import React, { useEffect, useState } from "react";

// BookCatalogApp.jsx
// Single-file React component (default export) implementing the Book Catalog v1 requirements.
// Uses Tailwind CSS utility classes for layout and spacing. Defaults are easy to change.

const DEFAULT_ISBNS = [
  // Two sample ISBN13 values. You can replace these with any ISBN13 from ITBook.store.
  "9781491950296",
  "9781492051725",
];

function BookCard({ book }) {
  // book: object returned by https://api.itbook.store/1.0/books/{isbn13}
  // The card has a fixed width and height so multiple cards align horizontally.
  return (
    <div className="flex-shrink-0 w-56 h-80 bg-white shadow rounded-lg p-3 flex flex-col items-center justify-between">
      <img
        src={book.image}
        alt={book.title}
        className="w-full h-40 object-contain mb-2"
      />
      <div className="text-sm text-center grow overflow-hidden">
        <h3 className="font-semibold text-sm leading-tight">{book.title}</h3>
        <p className="text-xs mt-1 text-gray-600 leading-snug">{book.authors}</p>
      </div>
      <a
        href={book.url}
        target="_blank"
        rel="noopener noreferrer"
        className="mt-3 inline-block text-xs underline"
      >
        View details
      </a>
    </div>
  );
}

export default function BookCatalogApp() {
  const [books, setBooks] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [isbnInput, setIsbnInput] = useState("");

  useEffect(() => {
    // Fetch the two default books on mount
    fetchBooks(DEFAULT_ISBNS);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  async function fetchBookByIsbn(isbn) {
    const endpoint = `https://api.itbook.store/1.0/books/${isbn}`;
    const res = await fetch(endpoint);
    if (!res.ok) {
      throw new Error(`Failed to fetch book ${isbn}: ${res.status}`);
    }
    const data = await res.json();
    if (data.error && data.error !== "0") {
      // ITBook API sometimes returns { error: "0", ... } on success
      throw new Error(`API error for ${isbn}`);
    }
    return data;
  }

  async function fetchBooks(isbns) {
    setLoading(true);
    setError("");
    try {
      const promises = isbns.map((i) => fetchBookByIsbn(i));
      const results = await Promise.all(promises);
      setBooks(results);
    } catch (err) {
      setError(err.message || "Failed to load books");
    } finally {
      setLoading(false);
    }
  }

  async function handleAddClick() {
    // Prompt the user for an ISBN13 (simple approach) and fetch/add the book
    let isbn = isbnInput.trim();
    if (!isbn) {
      isbn = window.prompt("Enter ISBN13 of the book to add (numbers only):");
      if (!isbn) return;
    }
    setLoading(true);
    setError("");
    try {
      const book = await fetchBookByIsbn(isbn);
      setBooks((prev) => [...prev, book]);
      setIsbnInput("");
    } catch (err) {
      setError(err.message || "Failed to add book");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col items-center p-6">
      {/* Header */}
      <header className="w-full max-w-5xl mb-6">
        <div className="bg-white rounded-lg shadow p-6">
          <h1 className="text-2xl font-bold">My Book Catalog</h1>
          <p className="text-sm text-gray-600 mt-1">A small React app for the COMP3170 assignment</p>
        </div>
      </header>

      {/* Content area */}
      <main className="w-full max-w-5xl flex-1">
        <div className="bg-white rounded-lg shadow p-6">
          <h2 className="text-lg font-semibold mb-4">Books</h2>

          {error && (
            <div className="mb-4 text-sm text-red-600">Error: {error}</div>
          )}

          <div className="flex items-start gap-4 overflow-x-auto py-2">
            {/* Render book cards */}
            {books.map((b) => (
              <BookCard key={b.isbn13} book={b} />
            ))}

            {/* Add button: same width + height as BookCard */}
            <div className="flex-shrink-0 w-56 h-80">
              <button
                onClick={handleAddClick}
                className="w-full h-full bg-indigo-600 hover:bg-indigo-700 text-white rounded-lg flex flex-col items-center justify-center focus:outline-none shadow"
                aria-label="Add book"
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="h-12 w-12 mb-2"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                </svg>
                <span className="text-sm font-semibold">Add</span>
              </button>
            </div>
          </div>

          <div className="mt-4 flex items-center gap-2">
            <input
              value={isbnInput}
              onChange={(e) => setIsbnInput(e.target.value)}
              placeholder="Enter ISBN13 to add (optional)"
              className="border rounded px-3 py-2 text-sm w-64"
            />
            <button
              onClick={handleAddClick}
              className="px-4 py-2 bg-indigo-500 text-white rounded hover:bg-indigo-600 text-sm"
            >
              Add ISBN
            </button>
            {loading && <span className="text-sm text-gray-600 ml-2">Loading…</span>}
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="w-full max-w-5xl mt-6">
        <div className="text-center text-xs text-gray-500">© {new Date().getFullYear()} My Book Catalog</div>
      </footer>
    </div>
  );
}
