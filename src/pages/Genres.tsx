import { motion } from 'framer-motion';
import { animeData } from '../data/animeData';
import { AnimeSection } from '../components/home/AnimeSection';

export const Genres: React.FC = () => {
  const genres = Array.from(new Set(animeData.flatMap(a => a.genres)));

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="pt-32 pb-20 max-w-7xl mx-auto px-4 md:px-6"
    >
      <div className="mb-16">
        <h1 className="text-5xl md:text-6xl font-black font-anime uppercase tracking-tighter mb-4">
          Browse by <span className="neon-text-purple">Genres</span>
        </h1>
        <p className="text-white/50 max-w-2xl text-lg">
          Explore our vast library of anime categorized by genre. From action-packed shonen to heart-touching romance.
        </p>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4 mb-20">
        {genres.map((genre, i) => (
          <motion.div
            key={genre}
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: i * 0.05 }}
            className="glass-card p-6 flex flex-col items-center justify-center cursor-pointer hover:neon-border-purple transition-all group aspect-square"
          >
            <div className="w-12 h-12 rounded-full bg-neon-purple/20 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
              <span className="text-neon-purple font-black text-xl">{genre[0]}</span>
            </div>
            <h3 className="text-white font-bold font-anime uppercase tracking-widest text-sm">{genre}</h3>
            <span className="text-white/30 text-[10px] mt-2">
              {animeData.filter(a => a.genres.includes(genre)).length} TITLES
            </span>
          </motion.div>
        ))}
      </div>

      <div className="space-y-10">
        {genres.slice(0, 5).map(genre => (
          <AnimeSection
            key={genre}
            title={genre}
            animeList={animeData.filter(a => a.genres.includes(genre))}
            viewAllLink={`/search?genre=${genre.toLowerCase()}`}
          />
        ))}
      </div>
    </motion.div>
  );
};
