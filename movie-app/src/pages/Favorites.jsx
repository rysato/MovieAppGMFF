import { useMovieContext } from "../context/MovieContext";
import MovieCard from "../components/MovieCard";
import "../css/Favorites.css";

function Favorites() {
  const { favorites } = useMovieContext();

  if (favorites.length > 0) {
    return (
      <div className="favorites">
        <h2>Meus Favoritos</h2>
        <div className="movies-grid">
          {favorites.map(m => <MovieCard movie={m} key={m.id} />)}
        </div>
      </div>
    );
  }
  return <div className="favorites-empty"><h2>Nada por aqui ainda!</h2></div>;
}
export default Favorites;