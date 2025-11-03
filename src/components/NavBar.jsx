import "../css/NavBar.css"
import { Link } from 'react-router-dom'
import { useMovieContext } from "../context/MovieContext";

const NavBar = () => {
  const { favorites } = useMovieContext();
  const count = favorites.length;
  return (
    <nav className='navbar'>
        <div className='navbar-brand'>
            <Link to="/">Movie App</Link>
        </div>
        <div className='navbar-links'>
            <Link to="/">Home</Link>
            <Link to="/favorites" className='favorites-link'>
              Favorites {count > 0 && <span className='favorites-count'>{count}</span>}
            </Link>
        </div>
    </nav>
  )
}

export default NavBar