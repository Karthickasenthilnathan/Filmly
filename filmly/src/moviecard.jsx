function MovieCard({ movie, removeMovie }) {
  return (
    <div className="movie-card">
      <span>{movie.title}</span>
      <button onClick={() => removeMovie(movie.id)}>❌ Remove</button>
    </div>
  );
}

export default MovieCard;
