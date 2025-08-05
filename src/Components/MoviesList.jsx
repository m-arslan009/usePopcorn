import DisplayMovie from "./DisplayMovie";

export default function MoviesList({
  movies,
  onMovieSelected,
  onSelectingMovie,
}) {
  const moviesList = movies.map((movies) => {
    return (
      <DisplayMovie
        key={movies.imdbID}
        moviePoster={movies.Poster}
        Title={movies.Title}
        onClicked={() => {
          onSelectingMovie(movies.imdbID);
          onMovieSelected();
        }}
      >
        <>
          <h2>{movies.Title}</h2>
          <p>📅{movies.Year}</p>
        </>
      </DisplayMovie>
    );
  });
  return <div className="movies-container">{moviesList}</div>;
}
