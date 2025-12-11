import React, { useState, useEffect } from 'react';
import Navbar from './Components/Navbar';
import Header from './Components/Header';
import MovieGrid from './Components/MovieGrid';
import MovieDetails from './Components/MovieDetails';
import Loading from './Components/Loading';

const API_KEY = '1daa7644d472479adb6744c648a08343';
const BASE_URL = 'https://api.themoviedb.org/3';

function App() {
  const [movies, setMovies] = useState([]);
  const [filteredMovies, setFilteredMovies] = useState([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedMovie, setSelectedMovie] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadMovies();
  }, []);

  useEffect(() => {
    if (searchQuery.trim() === '') {
      setFilteredMovies(movies);
    } else {
      const filtered = movies.filter(movie =>
        movie.title.toLowerCase().includes(searchQuery.toLowerCase())
      );
      setFilteredMovies(filtered);
    }
  }, [searchQuery, movies]);

  const loadMovies = async () => {
    try {
      setLoading(true);
      const response = await fetch(
        `${BASE_URL}/movie/popular?api_key=${API_KEY}&language=en-US&page=1`
      );
      const data = await response.json();
      setMovies(data.results);
      setFilteredMovies(data.results);
    } catch (error) {
      console.error('Failed to load movies:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleMovieClick = async (movie) => {
    try {
      const response = await fetch(
        `${BASE_URL}/movie/${movie.id}?api_key=${API_KEY}&language=en-US`
      );
      const details = await response.json();
      setSelectedMovie(details);
    } catch (error) {
      console.error('Failed to load movie details:', error);
    }
  };

  const handleBackClick = () => {
    setSelectedMovie(null);
  };

  const handleSearchChange = (query) => {
    setSearchQuery(query);
  };

  if (selectedMovie) {
    return (
      <>
        <Navbar />
        <MovieDetails movie={selectedMovie} onBack={handleBackClick} />
      </>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-purple-900 to-gray-900">
      <Navbar />
      
      <div className="container mx-auto px-4 py-8">
        <Header searchQuery={searchQuery} onSearchChange={handleSearchChange}/>{loading ? (
          <Loading />
        ) : (
          <>
            <div className="mb-4 text-gray-300 text-center">
              {filteredMovies.length} {filteredMovies.length === 1 ? 'movie' : 'movies'} found
            </div>

            <MovieGrid movies={filteredMovies} onMovieClick={handleMovieClick}/>{filteredMovies.length === 0 && (
              <div className="text-center text-gray-400 mt-12">
                <p className="text-xl">No movies found matching "{searchQuery}"</p>
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
}

export default App;