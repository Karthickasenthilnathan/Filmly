import { useState } from "react";
import "./App.css";

function App() {
  const [movie, setMovie] = useState("");
  const [movies, setMovies] = useState([]);

  const addMovie = () => {
    if (movie.trim() !== "") {
      setMovies([...movies, { name: movie, watched: false }]);
      setMovie("");
    }
  };

  const deleteMovie = (index) => {
    const newMovies = [...movies];
    newMovies.splice(index, 1);
    setMovies(newMovies);
  };

  const toggleWatched = (index) => {
    const newMovies = [...movies];
    newMovies[index].watched = !newMovies[index].watched;
    setMovies(newMovies);
  };

  return (
    <div className="App">
      <h1>🎥 Filmly – My Movie List</h1>

      <div className="input-section">
        <input
          type="text"
          value={movie}
          placeholder="Enter movie name..."
          onChange={(e) => setMovie(e.target.value)}
        />
        <button onClick={addMovie}>Add</button>
      </div>

      <ul>
        {movies.map((m, index) => (
          <li key={index} className={m.watched ? "watched" : ""}>
            {m.name}
            <button onClick={() => toggleWatched(index)}>
              {m.watched ? "✅ Watched" : "👀 Mark Watched"}
            </button>
            <button onClick={() => deleteMovie(index)}>❌ Delete</button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default App;
