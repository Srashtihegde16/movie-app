import React, { useEffect, useState } from "react";
import MovieCard from "./MovieCard";

function Favorites() {
  const [favorites, setFavorites] = useState([]);

  useEffect(() => {
    setFavorites(JSON.parse(localStorage.getItem("favorites")) || []);
  }, []);

  return (
    <div>
      <h1 style={{ padding: "20px" }}>❤️ Favorites</h1>
      <div className="movie-container">
        {favorites.length === 0 && <p>No favorites yet.</p>}
        {favorites.map((movie) => (
          <MovieCard key={movie.imdbID} movie={movie} />
        ))}
      </div>
    </div>
  );
}

export default Favorites;

// import React, { useState, useEffect } from "react";
// import MovieCard from "./MovieCard";

// function Favorites() {
//   const [favorites, setFavorites] = useState([]);

//   useEffect(() => {
//     const favs = JSON.parse(localStorage.getItem("favorites")) || [];
//     setFavorites(favs);
//   }, []);

//   const removeFavorite = (id) => {
//     const updated = favorites.filter((f) => f.imdbID !== id);
//     setFavorites(updated);
//     localStorage.setItem("favorites", JSON.stringify(updated));
//   };

//   return (
//     <div style={{ padding: "20px" }}>
//       <h2>Favorites</h2>
//       {favorites.length === 0 && <p>No favorite movies yet.</p>}
//       <div className="movie-container">
//         {favorites.map((movie) => (
//           <div key={movie.imdbID}>
//             <MovieCard movie={movie} />
//             <button
//               style={{ marginTop: "5px", background: "#e50914", color: "#fff" }}
//               onClick={() => removeFavorite(movie.imdbID)}
//             >
//               Remove
//             </button>
//           </div>
//         ))}
//       </div>
//     </div>
//   );
// }

// export default Favorites;
// import React from "react";

// function Favorites() {
//   return (
//     <div style={{ padding: "20px" }}>
//       <h2>Favorites Page</h2>
//       <p>Your favorite movies will appear here.</p>
//     </div>
//   );
// }

// export default Favorites;
