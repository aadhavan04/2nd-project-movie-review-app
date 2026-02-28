import { useEffect, useState } from "react";
import axios from "axios";
import StarRating from "./StarRating";

const API_KEY = "c8bcf92c";

function MovieDetails({
  movie,
  onBack,
  onRate,
  average,
  userRating,
}) {
  const [details, setDetails] = useState(null);

  useEffect(() => {
    fetchDetails();
  }, []);

  const fetchDetails = async () => {
    const res = await axios.get(
      `https://www.omdbapi.com/?apikey=${API_KEY}&i=${movie.imdbID}`
    );
    setDetails(res.data);
  };

  if (!details) return <p>Loading...</p>;

  return (
    <div className="details">
      <button 
      style={{borderRadius: "20px",
        alignSelf: "flex-start"
      }}
      onClick={onBack}>⬅ Back</button>

      <img src={details.Poster} alt={details.Title} />
      <h2>{details.Title}</h2>
      <p>{details.Plot}</p>

      <h3>Your Rating</h3>
      <StarRating
        rating={userRating}
        onRate={(value) => onRate(movie.imdbID, value)}
      />

      {average > 0 && (
        <>
          <h3>Average Rating</h3>
          <StarRating rating={Math.round(average)} readOnly />
          <p>⭐ {average}</p>
        </>
      )}
    </div>
  );
}

export default MovieDetails; 