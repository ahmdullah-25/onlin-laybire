import React from "react";
import BookList from "../components/BookList";

const Home: React.FC = () => {
  return (
    <div>
      <h1 className="text-3xl font-bold text-center my-6">Online Library</h1>
      <BookList />
    </div>
  );
};

export default Home;
