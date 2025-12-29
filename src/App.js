import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import MovieDetails from "./components/MovieDetails";
import Favorites from "./components/Favorites";
import Navbar from "./components/Navbar";

function App() {
  return (
    <Router>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/movie/:id" element={<MovieDetails />} />
        <Route path="/favorites" element={<Favorites />} />
      </Routes>
    </Router>
  );
}

export default App;
// import React from "react";
// import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
// import Home from "./pages/Home";
// import MovieDetails from "./components/MovieDetails";
// import Favorites from "./components/Favorites";
// import Navbar from "./components/Navbar";

// function App() {
//   return (
//     <Router>
//       <Navbar />
//       <Routes>
//         <Route path="/" element={<Home />} />
//         <Route path="/movie/:id" element={<MovieDetails />} />
//         <Route path="/favorites" element={<Favorites />} />
//       </Routes>
//     </Router>
//   );
// }

// export default App;


// // import React from "react";
// // import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
// // import Home from "./pages/Home";
// // import MovieDetails from "./components/MovieDetails";
// // import Favorites from "./components/Favorites";
// // import Navbar from "./components/Navbar";

// // function App() {
// //   return (
// //     <Router>
// //       <Navbar />
// //       <Routes>
// //         <Route path="/" element={<Home />} />
// //         <Route path="/movie/:id" element={<MovieDetails />} />
// //         <Route path="/favorites" element={<Favorites />} />
// //       </Routes>
// //     </Router>
// //   );
// // }

// // export default App;
// // import React, { useState } from "react";
// // import MovieCard from "./MovieCard";
// // import "./index.css";

// // const API_KEY = "e0903872"; 


// // function App() {
// //   const [query, setQuery] = useState("");
// //   const [movies, setMovies] = useState([]);

// //   const searchMovies = async (e) => {
// //     e.preventDefault();
// //     if (!query) return;

// //     const url = `https://www.omdbapi.com/?s=${query}&apikey=${API_KEY}`;
// //     const response = await fetch(url);
// //     const data = await response.json();

// //     if (data.Search) {
// //       setMovies(data.Search);
// //     } else {
// //       setMovies([]);
// //     }
// //   };

// //   return (
// //     <div className="app">
// //       <h1>🎬 Movie App</h1>
// //       <form onSubmit={searchMovies} className="search-form">
// //         <input
// //           type="text"
// //           placeholder="Search for a movie..."
// //           value={query}
// //           onChange={(e) => setQuery(e.target.value)}
// //         />
// //         <button type="submit">Search</button>
// //       </form>

// //       <div className="movie-container">
// //         {movies.length > 0 ? (
// //           movies.map((movie) => <MovieCard key={movie.imdbID} movie={movie} />)
// //         ) : (
// //           <p>No movies found. Try searching something else!</p>
// //         )}
// //       </div>
// //     </div>
// //   );
// // }

// // export default App;
