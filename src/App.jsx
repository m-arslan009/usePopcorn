import { useState, useEffect } from "react";
import "./App.css";
import MoviesList from "./Components/MoviesList";
import Header from "./Components/Header";
import History from "./Components/History";
import ToggleDisplay from "./Components/ToggleDisplay";
import DisplayMovieDetail from "./Components/DisplayMovieDetail";
import { useMovies } from "./Components/useMovies";
import { useLocalStorage } from "./Components/useLocalStorage";

function App() {
  const [searchedMovie, setSearchedMovie] = useState("");
  const [isSelected, setMoviesSelected] = useState(false);
  const [selectedMovie, setSelectedMovie] = useState(null);
  const [isDisplayList, setIsDisplayList] = useState(true);
  const [isDisplayHistory, setIsDisplayHistory] = useState(true);

  const [watchedMovies, setWatchedMovies] = useLocalStorage(
    "WatchedMovies",
    []
  );

  const { movies, isLoading, error } = useMovies(searchedMovie);

  useEffect(() => {
    document.title =
      selectedMovie !== null
        ? "Movie | " + selectedMovie?.Title
        : "🥤UsePopcorn";
  }, [selectedMovie]);

  function handleMovieSelected(flag) {
    setMoviesSelected(flag);
  }

  function handleSelectedMovie(movieId) {
    handleMovieSelected(true);
    const foundMovie = movies.find((movie) => movie.imdbID === movieId);
    setSelectedMovie(foundMovie);
  }

  function handleWatchedMovies(movie) {
    // Check if movie is already in watchlist to prevent duplicates
    const isAlreadyWatched = watchedMovies.some(
      (watchedMovie) => watchedMovie.imdbID === movie.imdbID
    );

    if (!isAlreadyWatched) {
      setWatchedMovies((prevMovies) => [...prevMovies, movie]);
    }

    setMoviesSelected(false);
    setSelectedMovie(null);
  }

  function handleRemoveWatchedMovie(movieId) {
    setWatchedMovies((prevMovies) =>
      prevMovies.filter((movie) => movie.imdbID !== movieId)
    );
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

export default App;

function Loader() {
  return (
    <div className="loader">
      <h2>Loading...</h2>
    </div>
  );
}

function Error({ message }) {
  return (
    <div className="error">
      <h2>
        <span>⛔</span> {message}
      </h2>
    </div>
  );
}
