import React from 'react';
import { Star, Calendar } from 'lucide-react';

const IMAGE_BASE_URL = 'https://image.tmdb.org/t/p';

const MovieCard = ({ movie, onClick }) => {
  const posterUrl = movie.poster_path
    ? `${IMAGE_BASE_URL}/w500${movie.poster_path}`
    : 'https://via.placeholder.com/500x750?text=No+Image';

  return (
    <div onClick={onClick} className="group cursor-pointer transition-transform duration-300 hover:scale-105">
      <div className="relative overflow-hidden rounded-lg shadow-lg bg-gray-800">
        <img src={posterUrl} alt={movie.title} className="w-full h-auto aspect-[2/3] object-cover"/>
        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
          <div className="absolute bottom-0 left-0 right-0 p-4">
            <h3 className="text-white font-semibold text-sm md:text-base line-clamp-2 mb-2">{movie.title}</h3>
            <div className="flex items-center justify-between text-xs text-gray-300">
              <div className="flex items-center gap-1"><Star size={14} className="text-yellow-400 fill-yellow-400" /><span>{movie.vote_average.toFixed(1)}</span></div>
              <div className="flex items-center gap-1"><Calendar size={14}/><span>{movie.release_date?.split('-')[0] || 'N/A'}</span></div>
            </div>
          </div>
        </div>

        <div className="p-3 md:hidden">
          <h3 className="text-white font-semibold text-sm line-clamp-2 mb-2">{movie.title}</h3>
          <div className="flex items-center justify-between text-xs text-gray-300">
            <div className="flex items-center gap-1"><Star size={12} className="text-yellow-400 fill-yellow-400"/><span>{movie.vote_average.toFixed(1)}</span></div>
            <div className="flex items-center gap-1"><Calendar size={12} /><span>{movie.release_date?.split('-')[0] || 'N/A'}</span></div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MovieCard;