import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Star, Play } from 'lucide-react';
import type { Anime } from '../../types/anime';
import { Badge } from '../common/Badge';

interface AnimeCardProps {
  anime: Anime;
}

export const AnimeCard: React.FC<AnimeCardProps> = ({ anime }) => {
  return (
    <Link to={`/anime/${anime.id}`} className="block group">
      <motion.div
        whileHover={{ y: -10, scale: 1.02 }}
        transition={{ type: "spring", stiffness: 300, damping: 20 }}
        className="relative aspect-[2/3] rounded-xl overflow-hidden glass-card transition-all duration-500 group-hover:neon-border-purple"
      >
        <img
          src={anime.coverImage}
          alt={anime.title}
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
        />

        {/* Overlays */}
        <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent opacity-80 transition-opacity group-hover:opacity-60"></div>

        {/* Glow Effect on Hover */}
        <div className="absolute inset-0 bg-neon-purple/0 group-hover:bg-neon-purple/5 transition-colors duration-500"></div>

        {/* Rating Badge */}
        <div className="absolute top-3 right-3 z-10">
          <Badge variant="blue" className="bg-background/60 backdrop-blur-md border-none shadow-none group-hover:shadow-neon-blue transition-shadow">
            <div className="flex items-center gap-1">
              <Star className="w-3 h-3 fill-current" />
              <span>{anime.rating}</span>
            </div>
          </Badge>
        </div>

        {/* Hover Content */}
        <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-20">
          <motion.div
            initial={{ scale: 0.5, opacity: 0 }}
            whileHover={{ scale: 1, opacity: 1 }}
            className="w-16 h-16 rounded-full bg-neon-purple/80 flex items-center justify-center backdrop-blur-sm shadow-neon-purple"
          >
            <Play className="w-8 h-8 fill-white text-white ml-1" />
          </motion.div>
        </div>

        {/* Bottom Info */}
        <div className="absolute bottom-0 left-0 right-0 p-4 transform translate-y-2 group-hover:translate-y-0 transition-transform duration-500 z-10">
          <h3 className="text-white font-bold text-sm line-clamp-1 mb-1 font-anime group-hover:neon-text-purple transition-colors">
            {anime.title}
          </h3>
          <div className="flex items-center gap-2">
            <span className="text-[10px] text-white/50 uppercase font-bold tracking-wider">{anime.year}</span>
            <span className="w-1 h-1 bg-white/20 rounded-full"></span>
            <span className="text-[10px] text-white/50 uppercase font-bold tracking-wider">{anime.episodes_count} EPS</span>
          </div>
        </div>
      </motion.div>
    </Link>
  );
};
