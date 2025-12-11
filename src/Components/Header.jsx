import React from 'react';
import SearchBar from './SearchBar';

const Header = ({ searchQuery, onSearchChange }) => {
  return (
    <header className="mb-8">
      <h1 className="text-4xl md:text-5xl font-bold text-white mb-2 text-center">Popcorn Movie </h1>
      <p className="text-gray-300 text-center mb-6">Discover your next favorite movie</p>
      <SearchBar searchQuery={searchQuery} onSearchChange={onSearchChange} />
    </header>
  );
};

export default Header;