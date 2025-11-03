import "../css/Favorites.css"
import MovieCard from "../components/MovieCard";
import { useMovieContext } from "../context/MovieContext";

const Favorites = () => {
  const { favorites } = useMovieContext();

  if (!favorites.length) {
    return (
      <div className='favorites-empty'>
        <h2>No Favorite Movies Yet</h2>
        <p>Start adding movies to your favorites and they will appear here</p>
      </div>
    )
  }

  return (
    <div className='favorites-page'>
      <h2>Your Favorites</h2>
      <div className='favorites-grid'>
        {favorites.map((movie) => (
          <MovieCard key={movie.id} movie={movie} />
        ))}
      </div>
    </div>
  )
}

export default Favorites