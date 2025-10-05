 import React from "react";
import { books } from "../data/books";

interface Props {
  book: books;
}

const BookCard: React.FC<Props> = ({ book }) => {
  return (
    <div className="border rounded p-4 shadow hover:shadow-lg transition">
      <img src={book.coverImageUrl} alt={book.title} className="w-full h-48 object-cover mb-2 rounded"/>
      <h2 className="text-lg font-bold">{book.title}</h2>
      <p className="text-gray-600">{book.author}</p>
      <a href={book.fileUrl} target="_blank" rel="noopener noreferrer" className="text-blue-500 mt-2 inline-block">Read</a>
    </div>
  );
};

export default BookCard;
