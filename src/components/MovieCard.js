import React from "react";
import { useNavigate } from "react-router-dom";

function MovieCard({ movie }) {
  const navigate = useNavigate();

  return (
    <div
      className="movie-card"
      onClick={() => navigate(`/movie/${movie.imdbID}`)}
    >
     <img
  src={movie.Poster !== "N/A" ? movie.Poster : "https://via.placeholder.com/300x450?text=No+Image"}
  alt={movie.Title}
/>

      <div className="movie-info">
        <h4>{movie.Title}</h4>
        <p>{movie.Year}</p>
      </div>
    </div>
  );
}

export default MovieCard;
// import React from "react";
// import { useNavigate } from "react-router-dom";

// function MovieCard({ movie }) {
//   const navigate = useNavigate();
//   return (
//     <div className="movie-card" onClick={() => navigate(`/movie/${movie.imdbID}`)}>
//       <img
//         src={movie.Poster !== "N/A" ? movie.Poster : "https://via.placeholder.com/300x450"}
//         alt={movie.Title}
//       />
//       <div className="movie-info">
//         <h3>{movie.Title}</h3>
//         <p>{movie.Year}</p>
//       </div>
//     </div>
//   );
// }

// export default MovieCard;