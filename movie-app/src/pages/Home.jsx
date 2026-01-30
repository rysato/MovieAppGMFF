import { useState, useEffect } from "react";
import MovieCard from "../components/MovieCard";
import { searchMovies, getPopularMovies } from "../services/api";
import "../css/Home.css";
function Home() {
  const [searchQuery, setSearchQuery] = useState("");
  const [movies, setMovies] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadPopular = async () => {
      try {
        const popular = await getPopularMovies();
        setMovies(popular);
      } catch (err) { console.error(err); }
      finally { setLoading(false); }
    };
    loadPopular();
  }, []);

  const handleSearch = async (e) => {
    e.preventDefault();
    if (!searchQuery.trim() || loading) return;
    setLoading(true);
    try {
      const results = await searchMovies(searchQuery);
      setMovies(results);
    } catch (err) { console.error(err); }
    finally { setLoading(false); }
  };

  return (
    <div className="home">
      <form onSubmit={handleSearch} className="search-form">
        <input type="text" placeholder="Pesquisar..." value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)} />
        <button type="submit">Buscar</button>
      </form>
      {loading ? <p>Carregando...</p> : (
        <div className="movies-grid">
          {movies.map(movie => <MovieCard movie={movie} key={movie.id} />)}
        </div>
      )}
    </div>
  );
}
export default Home;