import DisplayMovie from "./DisplayMovie";

export default function History({
  watchedMoviesList,
  onSelected,
  onRemoveMovie,
}) {
  const watchMoviesDisplayList =
    watchedMoviesList &&
    watchedMoviesList.map((movie) => {
      return (
        <DisplayMovie
          key={movie.imdbID}
          moviePoster={movie.Poster}
          Title={movie.Title}
        >
          <>
            <h2>{movie.Title}</h2>
            <div className="movie_stats">
              <p>📅{movie.Year}</p>
              <p>⭐{movie?.Rating || ""}</p>
              <p>🌟{movie?.ibmRating || ""}</p>
              <p>⏱{movie?.Duration || ""}</p>
              <p onClick={() => onRemoveMovie(movie.imdbID)}>⛔</p>
            </div>
          </>
        </DisplayMovie>
      );
    });

  function calcAvgIBMRating() {
    if (watchedMoviesList.length === 0) return "0.0";

    const totalRating = watchedMoviesList.reduce((acc, movie) => {
      return acc + (movie.ibmRating || 0);
    }, 0);

    const avgRating = totalRating / watchedMoviesList.length;
    return avgRating.toFixed(1);
  }

  function calcAvgYourRating() {
    if (watchedMoviesList.length === 0) return "0.0";

    const totalRating = watchedMoviesList.reduce((acc, movie) => {
      return acc + (movie.Rating || 0);
    }, 0);

    const avgRating = totalRating / watchedMoviesList.length;
    return avgRating.toFixed(1);
  }

  function calcAvgDuration() {
    if (watchedMoviesList.length === 0) return 0;

    const totalDuration = watchedMoviesList.reduce((acc, movie) => {
      return acc + (movie.Duration || 0);
    }, 0);

    const avgDuration = totalDuration / watchedMoviesList.length;
    return Math.round(avgDuration) || 0;
  }

  return (
    <div className="previous-movie_history">
      {!onSelected && (
        <>
          <div className="Watched-history">
            <h2>Watched Movies</h2>
            <div className="history-statistics">
              <p>#️⃣{watchedMoviesList ? watchedMoviesList.length : 0} movies</p>
              <p>⭐{watchedMoviesList ? calcAvgIBMRating() : 0}</p>
              <p>🌟{watchedMoviesList ? calcAvgYourRating() : 0}</p>
              <p>⏳{watchedMoviesList ? calcAvgDuration() : 0} min</p>
            </div>
          </div>
          <div className="watched-movies-list">{watchMoviesDisplayList}</div>
        </>
      )}
    </div>
  );
}
