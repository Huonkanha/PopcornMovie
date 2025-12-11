import React from 'react';
import { ArrowLeft, Star, Calendar } from 'lucide-react';

const IMAGE_BASE_URL = 'https://image.tmdb.org/t/p';

const MovieDetails = ({ movie, onBack }) => {
  const posterUrl = movie.poster_path
    ? `${IMAGE_BASE_URL}/original${movie.poster_path}`
    : 'https://via.placeholder.com/500x750?text=No+Image';

  const backdropUrl = movie.backdrop_path
    ? `${IMAGE_BASE_URL}/original${movie.backdrop_path}`
    : null;

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-purple-900 to-gray-900">{backdropUrl && (
    <div className="fixed inset-0 opacity-20 blur-sm" style={{backgroundImage: `url(${backdropUrl})`,backgroundSize: 'cover',backgroundPosition: 'center',}}/>)}
      <div className="relative z-10">
        <div className="container mx-auto px-4 py-8">
          <button onClick={onBack} className="flex items-center gap-2 text-white mb-6 hover:text-purple-400 transition-colors"><ArrowLeft size={24} /><span className="text-lg">Back to Movies</span></button>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="md:col-span-1">
              <img src={posterUrl} alt={movie.title} className="w-full rounded-lg shadow-2xl"/>
            </div>
            <div className="md:col-span-2 text-white">
              <h1 className="text-3xl md:text-5xl font-bold mb-4">{movie.title}</h1>
              {movie.tagline && (
                <p className="text-xl text-purple-300 italic mb-6">"{movie.tagline}"</p>)}

              <div className="flex flex-wrap gap-4 mb-6">
                <div className="flex items-center gap-2 bg-white/10 backdrop-blur-sm px-4 py-2 rounded-full"><Star className="text-yellow-400 fill-yellow-400" size={20} /><span className="text-lg font-semibold">{movie.vote_average.toFixed(1)} / 10</span></div>
                <div className="flex items-center gap-2 bg-white/10 backdrop-blur-sm px-4 py-2 rounded-full"><Calendar size={20} /><span>{movie.release_date}</span></div>{movie.runtime && (
                <div className="bg-white/10 backdrop-blur-sm px-4 py-2 rounded-full"><span>{movie.runtime} min</span></div>)}</div>{movie.genres && movie.genres.length > 0 && (
                <div className="mb-6">
                  <h2 className="text-xl font-semibold mb-3">Genres</h2>
                  <div className="flex flex-wrap gap-2">{movie.genres.map((genre) => (<span key={genre.id} className="px-4 py-2 bg-purple-600/50 backdrop-blur-sm rounded-full text-sm">{genre.name}</span>))}</div>
                </div>
              )}

              <div className="mb-6">
                <h2 className="text-xl font-semibold mb-3">Overview</h2>
                <p className="text-gray-300 leading-relaxed text-lg">
                  {movie.overview || 'No overview available.'}
                </p>
              </div>

              {movie.production_companies && movie.production_companies.length > 0 && (
                <div>
                  <h2 className="text-xl font-semibold mb-3">Production Companies</h2>
                  <div className="flex flex-wrap gap-4">{movie.production_companies.map((company) => (
                      <div key={company.id} className="text-gray-300">{company.name}</div>))}
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MovieDetails;