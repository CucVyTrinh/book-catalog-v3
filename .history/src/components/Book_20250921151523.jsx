import React from 'react';
import './Book.css'; // tùy chọn nếu muốn tách CSS

function Book({ title, price, image, link }) {
  return (
    <div className="book-card">
      <img src={image} alt={title} className="book-image"/>
      <h3 className="book-title">{title}</h3>
      <p className="book-price">{price}</p>
      <a href={link} target="_blank" rel="noopener noreferrer" className="book-button">
        Learn more
      </a>
    </div>
  );
}

export default Book;
