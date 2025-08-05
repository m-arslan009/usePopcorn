import { useState, useEffect } from "react";

const KEY = "b49c710";

const randomMovies = [
  "Batman",
  "Avatar",
  "Inception",
  "The Matrix",
  "Interstellar",
  "The Godfather",
  "Pulp Fiction",
  "The Dark Knight",
  "Forrest Gump",
  "Fight Club",
];

export function useMovies(searchedMovie, onSelectedMovie, onMovieSelected) {
  const [movies, setMovies] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    function getRandomeMovieName() {
      return randomMovies[Math.floor(Math.random() * randomMovies.length)];
    }

    const controller = new AbortController();

    async function fetchMovies() {
      try {
        setIsLoading(true);
        setError("");
        const res = await fetch(
          `https://www.omdbapi.com/?apikey=${KEY}&s=${
            searchedMovie ? searchedMovie : getRandomeMovieName()
            // getRandomeMovieName()
          }`,
          { signal: controller.signal }
        );

        if (!res.ok) {
          throw new Error("Failed to fetch movies. Please try again later.");
        }
        const data = await res.json();

        if (data.Response === "False") {
          setError("Movie not found");
          setMovies([]);
        } else {
          setMovies(data.Search || []);
          setError("");
        }
        console.log(data);
      } catch (error) {
        console.error(error);
        if (error.name !== "AbortError") setError(error.message);
        setMovies([]);
      } finally {
        setIsLoading(false);
      }
    }

    if (searchedMovie.length > 0 && searchedMovie.length < 3) {
      setMovies([]);
      setError("");
      //   setSelectedMovie(null);
      //   setMoviesSelected(false);

      onSelectedMovie?.(null);
      onMovieSelected?.(false);
      return;
    }

    fetchMovies();

    return () => {
      controller.abort();
    };
  }, [searchedMovie]);

  return { movies, isLoading, error };
}
