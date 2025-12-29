import React, { useEffect, useState } from "react";
import MovieCard from "../components/MovieCard";

const API_KEY = "e0903872";

function Home() {
  const [query, setQuery] = useState(""); // initial query empty
  const [movies, setMovies] = useState([]);
  const [loading, setLoading] = useState(true);

  const defaultMovies = ["Avengers", "Batman", "Inception", "Joker", "Interstellar"];

  // Fetch default popular movies on page load
  useEffect(() => {
    const fetchDefaultMovies = async () => {
      setLoading(true);
      const allMovies = [];
      for (let title of defaultMovies) {
        try {
          const res = await fetch(
            `https://www.omdbapi.com/?apikey=${API_KEY}&s=${encodeURIComponent(title)}`
          );
          const data = await res.json();
          if (data.Response === "True") {
            allMovies.push(...data.Search);
          }
        } catch (err) {
          console.error("Network error", err);
        }
      }
      setMovies(allMovies);
      setLoading(false);
    };

    fetchDefaultMovies();
  }, []);

  // Fetch movies based on user search
  const fetchMovies = async (search) => {
    if (!search) return;
    setLoading(true);
    try {
      const res = await fetch(
        `https://www.omdbapi.com/?apikey=${API_KEY}&s=${encodeURIComponent(search)}`
      );
      const data = await res.json();
      if (data.Response === "True") {
        setMovies(data.Search);
      } else {
        setMovies([]);
        console.error("OMDB API Error:", data.Error);
      }
    } catch (err) {
      console.error("Network error:", err);
      setMovies([]);
    } finally {
      setLoading(false);
    }
  };

  const handleSearch = (e) => {
    e.preventDefault();
    fetchMovies(query);
  };

  return (
    <div>
      <h1 style={{ padding: "20px" }}>🎬 Movie App</h1>

      <form onSubmit={handleSearch} style={{ padding: "0 20px" }}>
        <input
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search movies..."
        />
        <button type="submit" style={{ marginLeft: "10px" }}>
          Search
        </button>
      </form>

      {loading ? (
        <div className="spinner">Loading movies...</div>
      ) : movies.length === 0 ? (
        <div style={{ padding: "20px" }}>No movies found.</div>
      ) : (
        <div className="movie-container">
          {movies.map((movie) => (
            <MovieCard key={movie.imdbID} movie={movie} />
          ))}
        </div>
      )}
    </div>
  );
}

export default Home;


//   useEffect(() => {
//     fetchMovies(query);
//   }, []);

//   const handleSearch = (e) => {
//     e.preventDefault();
//     fetchMovies(query);
//   };

//   return (
//     <div>
//       <h1 style={{ padding: "20px" }}>🎬 Movie App</h1>

//       <form onSubmit={handleSearch} style={{ padding: "0 20px" }}>
//         <input
//           value={query}
//           onChange={(e) => setQuery(e.target.value)}
//           placeholder="Search movies..."
//         />
//         <button type="submit" style={{ marginLeft: "10px" }}>
//           Search
//         </button>
//       </form>

//       {loading ? (
//         <div className="spinner">Loading movies...</div>
//       ) : (
//         <div className="movie-container">
//           {movies.map((movie) => (
//             <MovieCard key={movie.imdbID} movie={movie} />
//           ))}
//         </div>
//       )}
//     </div>
//   );
// }

// export default Home;
// import React, { useState } from "react";
// import MovieCard from "../components/MovieCard";

// const API_KEY = "e0903872";

// function Home() {
//   const [query, setQuery] = useState("");
//   const [movies, setMovies] = useState([]);
//   const [error, setError] = useState("");

//   const searchMovies = async (e) => {
//     e.preventDefault();
//     if (!query) return;

//     try {
//       setError("");
//       const response = await fetch(
//         `https://www.omdbapi.com/?apikey=${API_KEY}&s=${encodeURIComponent(query)}`
//       );
//       const data = await response.json();

//       if (data.Response === "True") {
//         setMovies(data.Search);
//       } else {
//         setMovies([]);
//         setError(data.Error);
//       }
//     } catch (err) {
//       setError("Failed to fetch movies.");
//     }
//   };

//   return (
//     <div>
//       <h1>🎬 Movie App</h1>
//       <form onSubmit={searchMovies} style={{ margin: "20px" }}>
//         <input
//           type="text"
//           placeholder="Search movies..."
//           value={query}
//           onChange={(e) => setQuery(e.target.value)}
//         />
//         <button type="submit">Search</button>
//       </form>
//       {error && <p style={{ color: "red" }}>{error}</p>}
//       <div className="movie-container">
//         {movies.map((movie) => (
//           <MovieCard key={movie.imdbID} movie={movie} />
//         ))}
//       </div>
//     </div>
//   );
// }

// export default Home;
