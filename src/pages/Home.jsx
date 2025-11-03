import "../css/Home.css"
import MovieCard from "../components/MovieCard";
import { useState , useEffect} from "react";
import { searchMovies, getPopularMovies } from "../services/api";
import { useMovieContext } from "../context/MovieContext";
const Home = () => {

  const [movies , setMovies] = useState([])
  const [error , setError ] = useState(null)
  const [loading , setLoading] = useState(true)


  useEffect(()=>{
    const loadPopularMovies = async () =>{
      try {
        const popularMovies = await getPopularMovies();
        setMovies(popularMovies);
      } catch(err) {
        setError("Failed To Load Movies");
      }
      finally{
        setLoading(false);
      }
      
    }
    loadPopularMovies()
  },[])


  const handleSearch = async (e) => {
    e.preventDefault();
    alert(searchQuery)
    if(!searchQuery.trim())
        return;
    if(loading)
        return;
    setLoading(true);
    try{
      const searchResult =  await searchMovies(searchQuery);
      setMovies(searchResult);
      setError(null);

    }catch(err) {
      setError("Failed to search movies... ")
    }
    finally {
      setLoading(false);
    }
    setSearchQuery("")
  };

  const [searchQuery , setSearchQuery] = useState("")
  return (
    <div className="home">
      <form onSubmit={handleSearch} className="search-form">
        <input
          type="text"
          placeholder="Search for movies..."
          className="search-input"
          value={searchQuery}
          onChange={(e)=> setSearchQuery(e.target.value)}
        />
        <button type="submit" className="search-button">Search</button>
      </form>

      {loading && <div className="">....Loading</div>}
      {error &&  <div className="error-message">{error}</div>}
      <div className="movies-grid">
        {movies.map((movie) => (
          movie.title.toLowerCase().includes(searchQuery) && <MovieCard movie={movie} key={movie.id} />
        ))}
        
      </div>
    </div>
  );
};

export default Home;
