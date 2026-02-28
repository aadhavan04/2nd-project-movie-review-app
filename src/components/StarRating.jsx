function StarRating({ rating = 0, onRate, readOnly }) {
  return (
    <div>
      {[1, 2, 3, 4, 5].map((star) => (
        <span
          key={star}
          style={{
            fontSize: "26px",
            cursor: readOnly ? "default" : "pointer",
            color: star <= rating ? "gold" : "gray",
          }}
          onClick={() => !readOnly && onRate(star)}
        >
          ★
        </span>
      ))}
    </div>
  );
}

export default StarRating;