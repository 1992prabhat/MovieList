import React, { useState, useEffect } from "react";
import { useDebounce } from "react-use";

import Search from "./components/Search";
import Spinner from "./components/Spinner";
import MovieCard from "./components/MovieCard";
import { getTrendingMovies, updateSearchCount } from "./appwrite";
import Pagination from "./components/Pagination";

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL;
const API_KEY = import.meta.env.VITE_TMDB_API_KEY;

const API_OPTIONS = {
  method: "GET",
  headers: {
    accept: "application/json",
    Authorization: `Bearer ${API_KEY}`,
  },
};
const App = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const [movieList, setMovieList] = useState([]);
  const [trendingMovies, setTrendingMovies] = useState([]);
  const [errorMessage, setErrorMessage] = useState("");
  const [loading, setLoading] = useState(false);
  const [debouncedTerm, setDebouncedTerm] = useState("");
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(0);
  useDebounce(() => setDebouncedTerm(searchTerm), 1000, [searchTerm]);

  useEffect(() => {
    const fetchMovies = async (query = "") => {
      try {
        setLoading(true);
        const endpoint = query
          ? `${API_BASE_URL}/search/movie?query=${encodeURIComponent(query)}`
          : `${API_BASE_URL}/discover/movie?sort_by=popularity.desc&page=${page}`;

        const response = await fetch(endpoint, API_OPTIONS);

        if (!response.ok) {
          throw new Error("Failed to fetch movie");
        }

        const data = await response.json();
        console.log(data.total_pages);
        if (data.Response === "False") {
          setErrorMessage(data.Error || "Failed to fetch movie");
          setMovieList([]);
          return;
        }
        setMovieList(data.results);
        setTotalPages(data.total_pages);
        if (query && data.results.length > 0) {
          updateSearchCount(query, data.results[0]);
        }
      } catch (error) {
        console.error(`Error fetching movies ${error}`);
        setLoading(false);
        setErrorMessage("Error fetching movies, please try again later.");
      } finally {
        setLoading(false);
      }
    };

    fetchMovies(debouncedTerm);
  }, [debouncedTerm, page]);

  useEffect(() => {
    const loadTrendingMovies = async () => {
      try {
        const movies = await getTrendingMovies();
        console.log(movies);
        setTrendingMovies(movies);
      } catch (error) {
        console.log(error);
      }
    };

    loadTrendingMovies();
  }, []);
  return (
    <main>
      <div className="pattern" />
      <div className="wrapper">
        <header>
          <img src="./hero.png" alt="Hero Banner" />
          <h1>
            Find <span className="text-gradient">Movies</span> You'll Enjoy
            Without the Hassle
          </h1>
          <Search searchTerm={searchTerm} setSearchTerm={setSearchTerm} />
        </header>

        {trendingMovies.length > 0 && (
          <section className="trending">
            <h2>Trending Movies</h2>
            <ul>
              {trendingMovies.map((movie, index) => (
                <li key={movie.$id}>
                  <p>{index + 1}</p>
                  <img src={movie.poster_url} alt={movie.title} />
                </li>
              ))}
            </ul>
          </section>
        )}
        <section className="all-movies">
          <h2>All Movies</h2>
          {loading ? (
            <Spinner />
          ) : errorMessage ? (
            <p className="text-red-500">{errorMessage}</p>
          ) : (
            <ul>
              {movieList.map((movie) => (
                <MovieCard key={movie.id} movie={movie} />
              ))}
            </ul>
          )}
        </section>
      </div>
      <div className="p-8">
        <Pagination
          currentPage={page}
          totalPages={totalPages}
          setPage={setPage}
        />
      </div>
    </main>
  );
};

export default App;
