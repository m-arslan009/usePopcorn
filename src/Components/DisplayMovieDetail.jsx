import Rating from "./Rating";
import { useKey } from "./useKey";
import { useState, useMemo, useEffect, useRef } from "react";

export default function DisplayMovieDetail({
  movie,
  onClicked,
  onAddToWatchlist,
}) {
  const [rating, setRating] = useState(0);
  const ratingCount = useRef(0);

  const RANDOM_VAL = useMemo(() => {
    const seed = movie?.imdbID ? movie.imdbID.charCodeAt(0) : 1;
    return (
      Math.floor((Math.random() + (seed % 10) / 10) * (280 - 190 + 1)) + 190
    );
  }, [movie?.imdbID]);

  const IBM_RATING = useMemo(() => {
    const seed = movie?.imdbID ? movie.imdbID.charCodeAt(1) || 1 : 1;
    return (
      Math.round(
        ((Math.random() + (seed % 10) / 10) * (10.0 - 6.0) + 6.0) * 10
      ) / 10
    );
  }, [movie?.imdbID]);

  useKey("Escape", onClicked);

  useEffect(() => {
    if (rating) {
      ratingCount.current++;
      console.log("Rating count:", ratingCount.current);
    }
  }, [rating]);

  function AddToWatchlist() {
    onAddToWatchlist({
      ...movie,
      Rating: rating,
      Duration: RANDOM_VAL,
      ibmRating: IBM_RATING,
    });
  }
  return (
    <>
      <div className="display-movie-detail">
        <img src={`${movie.Poster}`} alt={`${movie.Title}`} />
        <div className="detailing">
          <h3>{movie.Title}</h3>
          <p>Release in: {movie.Year}</p>
          <p>⭐ {IBM_RATING}</p>
          <p>🌟{Math.round(rating * 10) / 10}</p>
          <p>Total Duration: {RANDOM_VAL}.MIN</p>
        </div>
        <button onClick={onClicked} className="back-btn">
          ⬅
        </button>
      </div>
      <div className="movie-rating">
        <Rating
          rating={rating}
          onMovieRating={(rate) => setRating(rate)}
          maxSize={10}
          size="20"
        />
        {rating ? (
          <button onClick={AddToWatchlist}>Add to Watchlist</button>
        ) : (
          ""
        )}
      </div>
    </>
  );
}
