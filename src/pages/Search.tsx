import { useState } from 'react';
import { motion } from 'framer-motion';
import { Search as SearchIcon, SlidersHorizontal } from 'lucide-react';
import { animeData } from '../data/animeData';
import { AnimeCard } from '../components/home/AnimeCard';
import { Badge } from '../components/common/Badge';

export const Search: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedGenre, setSelectedGenre] = useState<string | null>(null);

  const genres = Array.from(new Set(animeData.flatMap(a => a.genres)));

  const filteredAnime = animeData.filter(anime => {
    const matchesSearch = anime.title.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesGenre = !selectedGenre || anime.genres.includes(selectedGenre);
    return matchesSearch && matchesGenre;
  });

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="pt-32 pb-20 max-w-7xl mx-auto px-4 md:px-6"
    >
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-12">
        <div className="flex-1 max-w-2xl">
          <h1 className="text-4xl md:text-5xl font-black font-anime uppercase tracking-tighter mb-6">
            Search <span className="neon-text-purple">Anime</span>
          </h1>
          <div className="relative">
            <SearchIcon className="absolute left-6 top-1/2 -translate-y-1/2 text-white/40 w-6 h-6" />
            <input
              type="text"
              placeholder="Search by title, studio, or genre..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full bg-glass border border-glass-border rounded-2xl py-5 pl-16 pr-6 focus:outline-none focus:border-neon-purple/50 focus:ring-1 focus:ring-neon-purple/50 transition-all text-lg backdrop-blur-xl"
            />
          </div>
        </div>

        <div className="flex flex-wrap gap-4">
          <div className="flex items-center gap-2 px-6 py-4 bg-glass border border-glass-border rounded-2xl backdrop-blur-xl text-white/70 font-bold uppercase tracking-widest text-xs cursor-pointer hover:border-neon-blue transition-colors">
            <SlidersHorizontal className="w-4 h-4" />
            Advanced Filters
          </div>
        </div>
      </div>

      <div className="flex flex-wrap gap-3 mb-12">
        <Badge
          variant={selectedGenre === null ? 'purple' : 'glass'}
          className="cursor-pointer py-2 px-4"
          onClick={() => setSelectedGenre(null)}
        >
          All Genres
        </Badge>
        {genres.map(genre => (
          <Badge
            key={genre}
            variant={selectedGenre === genre ? 'purple' : 'glass'}
            className="cursor-pointer py-2 px-4"
            onClick={() => setSelectedGenre(genre)}
          >
            {genre}
          </Badge>
        ))}
      </div>

      {filteredAnime.length > 0 ? (
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-6 md:gap-8">
          {filteredAnime.map((anime, index) => (
            <motion.div
              key={anime.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.05 }}
            >
              <AnimeCard anime={anime} />
            </motion.div>
          ))}
        </div>
      ) : (
        <div className="text-center py-40">
          <div className="text-6xl mb-6">🛸</div>
          <h3 className="text-2xl font-bold text-white/40 font-anime uppercase">No results found for "{searchTerm}"</h3>
        </div>
      )}
    </motion.div>
  );
};
