import { useState, useEffect } from "react";
import { randomMovies, KEY, Error, Loader } from "./App";
import DisplayMovieDetail from "./Components/DisplayMovieDetail";
import Header from "./Components/Header";
import History from "./Components/History";
import MoviesList from "./Components/MoviesList";
import ToggleDisplay from "./Components/ToggleDisplay";

export function App() {
  const [movies, setMovies] = useState([]);
  const [searchedMovie, setSearchedMovie] = useState("");
  const [isSelected, setMoviesSelected] = useState(false);
  const [selectedMovie, setSelectedMovie] = useState(null);
  const [isDisplayList, setIsDisplayList] = useState(true);
  const [isDisplayHistory, setIsDisplayHistory] = useState(true);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");
  const [watchedMovies, setWatchedMovies] = useState(() =>
    JSON.parse(localStorage.getItem("WatchedMovies"))
  );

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
      setSelectedMovie(null);
      setMoviesSelected(false);
      return;
    }

    fetchMovies();

    return () => {
      controller.abort();
    };
  }, [searchedMovie]);

  useEffect(() => {
    document.title =
      selectedMovie !== null
        ? "Movie | " + selectedMovie?.Title
        : "🥤UsePopcorn";
  }, [selectedMovie]);

  function handleSelectedMovie(movieId) {
    setMoviesSelected(true);
    const foundMovie = movies.find((movie) => movie.imdbID === movieId);
    setSelectedMovie(foundMovie);
  }

  function handleWatchedMovies(movie) {
    setWatchedMovies((prevMovies) => [...prevMovies, movie]);

    localStorage.setItem(
      "WatchedMovies",
      JSON.stringify([...watchedMovies, movie])
    );

    setMoviesSelected(false);
    setSelectedMovie(null);
  }

  useEffect(() => {
    localStorage.setItem("WatchedMovies", JSON.stringify(watchedMovies));
  }, [watchedMovies]);

  function handleRemoveWatchedMovie(movieId) {
    const updatedWatchList = watchedMovies.filter(
      (movie) => movie.imdbID !== movieId
    );

    setWatchedMovies(updatedWatchList);
    localStorage.setItem("WatchedMovies", JSON.stringify(updatedWatchList));
    setSelectedMovie(null);
    setMoviesSelected(false);
  }

  return (
    <div>
      <Header
        resultFound={movies.length || 0}
        onSearch={setSearchedMovie}
        searchVal={searchedMovie}
      />
      {/* <Header resultFound={movies.length || 0} /> */}
      <div className="main">
        <div className="movies-list">
          <ToggleDisplay>
            <button onClick={() => setIsDisplayList(!isDisplayList)}>
              {isDisplayList ? "➖" : "➕"}
            </button>
          </ToggleDisplay>
          {isDisplayList && (
            <>
              {isLoading && <Loader />}
              {!isLoading && !error && (
                <MoviesList
                  movies={movies}
                  onMovieSelected={() => setMoviesSelected(true)}
                  onSelectingMovie={handleSelectedMovie}
                />
              )}
              {error && <Error message={error} />}
            </>
          )}
        </div>

        <div className="selected-movie">
          <ToggleDisplay>
            <button onClick={() => setIsDisplayHistory(!isDisplayHistory)}>
              {isDisplayHistory ? "➖" : "➕"}
            </button>
          </ToggleDisplay>
          {isDisplayHistory && (
            <>
              {!isSelected ? (
                <History
                  watchedMoviesList={watchedMovies}
                  onSelected={isSelected}
                  onRemoveMovie={handleRemoveWatchedMovie}
                />
              ) : (
                <DisplayMovieDetail
                  movie={selectedMovie}
                  onClicked={() => {
                    setSelectedMovie(null);
                    setMoviesSelected(false);
                  }}
                  onAddToWatchlist={handleWatchedMovies}
                />
              )}
            </>
          )}
        </div>
      </div>
    </div>
  );
}
