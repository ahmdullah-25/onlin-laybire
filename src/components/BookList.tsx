import React from "react";
import { books } from "../data/books";
import BookCard from "./BookCard";

const BookList: React.FC = () => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 p-4">
      {books.map(book => <BookCard key={book.id} book={book} />)}
    </div>
  );
};

export default BookList;
