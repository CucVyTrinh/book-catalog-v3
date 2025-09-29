import React from 'react';
import Book from './components/Book';
import data from './data/books.json';
import './App.css';

function App() {
  return (
    <div className="app">
      <header className="header">
        <h1>Book Catalog</h1>
      </header>

      <main className="book-grid">
        <div className="add-card">
          <span>+ Add</span>
        </div>

        {data.map(book => (
          <Book
            key={book.isbn13}
            title={book.title}
            price={book.price}
            image={book.image}
            link={book.url}
          />
        ))}
      </main>

      <footer className="footer">
        © 2025 Vy's Book Catalog
      </footer>
    </div>
  );
}

export default App;
