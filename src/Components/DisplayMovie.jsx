export default function DisplayMovie({
  moviePoster,
  Title,
  onClicked,
  children,
}) {
  return (
    <div className="movie" onClick={onClicked}>
      <img src={moviePoster} alt={Title} />
      <div className="movie-info">{children}</div>
    </div>
  );
}
