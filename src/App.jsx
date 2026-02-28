import { useState, useEffect } from "react";
import axios from "axios";
import MovieCard from "./components/MovieCard";
import MovieDetails from "./components/MovieDetails";
import "./App.css";

const API_KEY = "c8bcf92c";

function App() {
  const [movies, setMovies] = useState([]);
  const [suggested, setSuggested] = useState([]);
  const [search, setSearch] = useState("");
  const [selectedMovie, setSelectedMovie] = useState(null);

  const [genreFilter, setGenreFilter] = useState("");
  const [yearFilter, setYearFilter] = useState("");

  const [ratings, setRatings] = useState(() => {
  const saved = localStorage.getItem("movieRatings");
  return saved ? JSON.parse(saved) : {};
});

useEffect(() => {
    localStorage.setItem("movieRatings", JSON.stringify(ratings));
  }, [ratings]);

  

  useEffect(() => {
    if (search.trim() !== "") {
      fetchMovies();
    }
  }, [search, yearFilter]);

  const fetchMovies = async () => {
    try {
      const res = await axios.get(
        `https://www.omdbapi.com/?apikey=${API_KEY}&s=${search}`
      );

      if (res.data.Search) {
        let results = res.data.Search;

        if (yearFilter) {
          results = results.filter(
            (movie) => movie.Year === yearFilter
          );
        }

        setMovies(results);
      } else {
        setMovies([]);
      }
    } catch (error) 
     { console.error("Search error:", error);}
    };

  
useEffect(() => {
    const fetchSuggested = async () => {
      try {
        const res = await axios.get(
          `https://www.omdbapi.com/?apikey=${API_KEY}&s=singam`
        );

        if (res.data.Search) {
          setSuggested(res.data.Search.slice(0, 8));
        }
      } catch (error) {
        console.error("Suggested error:", error);
      }
    };

    fetchSuggested();
  }, []);






  const handleRating = (movieId, value) => {
    setRatings((prev) => {
      const existing = prev[movieId];

      if (existing) {
        const newTotal =
          existing.total - existing.userRating + value;

        return {
          ...prev,
          [movieId]: {
            total: newTotal,
            count: existing.count,
            userRating: value,
          },
        };
      } else {
        return {
          ...prev,
          [movieId]: {
            total: value,
            count: 1,
            userRating: value,
          },
        };
      }
    });
  };

  const getAverage = (movieId) => {
    const data = ratings[movieId];
    if (!data) return 0;
    return (data.total / data.count).toFixed(1);
  };

  const getUserRating = (movieId) => {
    return ratings[movieId]?.userRating || 0;
  };

 
    return (
    <div className="app">
      <h1>🎬 Movie Review App</h1>

     


      <div className="search-wrapper">
        <input
          type="text"
          placeholder="Search movies..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

    

      <div className="filters">
        <select
          value={yearFilter}
          onChange={(e) => setYearFilter(e.target.value)}>
        <option value="">Filter by Year</option>
        <option value="2026">2026</option>
        <option value="2025">2025</option>
        <option value="2024">2024</option>
        <option value="2023">2023</option>
        <option value="2022">2022</option>
        <option value="2021">2021</option>
        <option value="2020">2020</option>
        <option value="2019">2019</option>
        </select>

        <select
          value={genreFilter}
          onChange={(e) => setGenreFilter(e.target.value)}>
         <option value="">Filter by Genre</option>
          <option value="Action">Action</option>
          <option value="Comedy">Comedy</option>
          <option value="Drama">Drama</option>
          <option value="Thriller">Thriller</option>
          <option value="Horror">Horror</option>
        </select>
      </div>

      {selectedMovie ? 
        (<MovieDetails
          movie={selectedMovie}
          onBack={() => setSelectedMovie(null)}
          onRate={handleRating}
          average={getAverage(selectedMovie.imdbID)}
          userRating={getUserRating(selectedMovie.imdbID)}
        /> ):

       search.trim() === "" ? 
            (<div className="suggested">
          <h2>Suggested Movies</h2>

          <div className="auto-slider">
       <div className="auto-slider-track">
        {suggested.concat(suggested).map((movie, index) => (
        <img
         key={movie.imdbID + index}
        src={
         movie.Poster !== "N/A"
        ? movie.Poster
                      : "https://via.placeholder.com/200x300?text=No+Image" }
                 
                  alt={movie.Title}
                  onClick={() => setSelectedMovie(movie)}
                  onError={(e) =>
                    (e.target.src =
                      "https://via.placeholder.com/200x300?text=No+Image")
                  }
                />
              ))}
            </div>
           </div>
           </div> ):
       (
        <div className="grid">
          {movies.map((movie) => (
            <MovieCard
              key={movie.imdbID}
              movie={movie}
              average={getAverage(movie.imdbID)}
              userRating={getUserRating(movie.imdbID)}
              onClick={() => setSelectedMovie(movie)}
            />
          ))}
        </div>
      )}
    </div>
  );
}

export default App;