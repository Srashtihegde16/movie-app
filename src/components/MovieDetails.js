import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";

const API_KEY = "e0903872";

function MovieDetails() {
  const { id } = useParams();
  const [movie, setMovie] = useState({});
  const [favorites, setFavorites] = useState(
    JSON.parse(localStorage.getItem("favorites")) || []
  );

  useEffect(() => {
    fetch(`https://www.omdbapi.com/?apikey=${API_KEY}&i=${id}`)
      .then((res) => res.json())
      .then((data) => setMovie(data));
  }, [id]);

  const isFav = favorites.some((f) => f.imdbID === id);

  const toggleFavorite = () => {
    let updated;
    if (isFav) {
      updated = favorites.filter((f) => f.imdbID !== id);
    } else {
      updated = [...favorites, movie];
    }
    setFavorites(updated);
    localStorage.setItem("favorites", JSON.stringify(updated));
  };

  return (
    <div style={{ padding: "20px" }}>
      <h1>{movie.Title}</h1>
      <img src={movie.Poster} alt={movie.Title} style={{ width: "300px" }} />
      <p>{movie.Plot}</p>
      <p><b>Genre:</b> {movie.Genre}</p>
      <p><b>Rating:</b> {movie.imdbRating}</p>
      <p><b>Runtime:</b> {movie.Runtime}</p>
      <p><b>Actors:</b> {movie.Actors}</p>

      <button onClick={toggleFavorite}>
        {isFav ? "Remove from Favorites" : "Add to Favorites"}
      </button>
    </div>
  );
}

export default MovieDetails;
// import React, { useState, useEffect } from "react";
// import { useParams } from "react-router-dom";

// const API_KEY = "e0903872";

// function MovieDetails() {
//   const { id } = useParams();
//   const [movie, setMovie] = useState({});
//   const [favorites, setFavorites] = useState(
//     JSON.parse(localStorage.getItem("favorites")) || []
//   );

//   useEffect(() => {
//     fetch(`https://www.omdbapi.com/?apikey=${API_KEY}&i=${id}`)
//       .then((res) => res.json())
//       .then((data) => setMovie(data));
//   }, [id]);

//   const toggleFavorite = () => {
//     let updated = [...favorites];
//     if (favorites.find((f) => f.imdbID === id)) {
//       updated = updated.filter((f) => f.imdbID !== id);
//     } else {
//       updated.push(movie);
//     }
//     setFavorites(updated);
//     localStorage.setItem("favorites", JSON.stringify(updated));
//   };

//   return (
//     <div style={{ padding: "20px" }}>
//       <h1>{movie.Title}</h1>
//       <img src={movie.Poster} alt={movie.Title} style={{ width: "300px" }} />
//       <p>{movie.Plot}</p>
//       <p>Genre: {movie.Genre}</p>
//       <p>Rating: {movie.imdbRating}</p>
//       <p>Runtime: {movie.Runtime}</p>
//       <p>Actors: {movie.Actors}</p>
//       <button onClick={toggleFavorite}>
//         {favorites.find((f) => f.imdbID === id) ? "Remove from Favorites" : "Add to Favorites"}
//       </button>
//     </div>
//   );
// }

// export default MovieDetails;
