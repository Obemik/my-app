import React from "react";
import PropTypes from "prop-types";
import "./Book.css";

function BookCard({ title, author, year}) {
    return (
        <div className="book-card">
            <h3 className="book-title">{title}</h3>
            <p className="book-meta">by {author}</p>
            <p className="book-year">{year}</p>
            <span className="book-badge">Book</span>
        </div>
    );
}

export { BookCard };

BookCard.propTypes = {
    title: PropTypes.string,
    author: PropTypes.string,
    year: PropTypes.oneOfType([PropTypes.string, PropTypes.number]),
};

BookCard.defaultProps = {
    title: "Unknown Title",
    author: "Unknown Author",
    year: "Unknown Year",
};