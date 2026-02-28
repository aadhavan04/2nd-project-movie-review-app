import StarRating from "./StarRating";

function MovieCard({ movie, average, userRating, onClick }) {
  return (
    <div className="card" onClick={onClick}>
      <img src={movie.Poster} alt={movie.Title} />
      <h3>{movie.Title}</h3>
      <p>{movie.Year}</p>

      {average > 0 && (
        <>
          <StarRating rating={Math.round(average)} readOnly />
          <p>⭐ Avg: {average}</p>
        </>)}
      

      {userRating > 0 && (
        <p style={{ color: "lightgreen" }}>
          Your Rating: {userRating}
        </p>)}
      </div>
  );
}

export default MovieCard;