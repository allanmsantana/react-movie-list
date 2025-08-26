import type { FormEvent } from "react";

import { useState } from "react";

// Components
import MovieCard from "@/components/MovieCard";

import "./styles.css";

interface IHomeProps {}

function Home({}: IHomeProps) {
  const [searchQuery, setSearchQuery] = useState("");

  const movies = [
    { id: 1, title: "John Wick", release_date: "2020", url: "" },
    { id: 2, title: "Terminator", release_date: "1999", url: "" },
    { id: 3, title: "The Matrix", release_date: "1998", url: "" },
  ];

  function handleSearch(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();

    setSearchQuery("");
  }

  return (
    <div className="home">
      <form onSubmit={handleSearch} className="search-form">
        <input
          type="text"
          placeholder="Search for movies..."
          className="search-input"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
        />
        <button type="submit" className="search-btn">
          Search
        </button>
      </form>
      <div className="movies-grid">
        {movies.map((movie) => (
          <MovieCard key={movie.id} movie={movie} />
        ))}
      </div>
    </div>
  );
}

export default Home;
