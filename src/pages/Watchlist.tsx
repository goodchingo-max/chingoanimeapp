import { motion } from 'framer-motion';
import { Bookmark, Play, Trash2, Clock } from 'lucide-react';
import { animeData } from '../data/animeData';
import { Badge } from '../components/common/Badge';
import { Button } from '../components/common/Button';

export const Watchlist: React.FC = () => {
  const watchlistItems = animeData.slice(0, 3);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="pt-32 pb-20 max-w-7xl mx-auto px-4 md:px-6"
    >
      <div className="flex items-center justify-between mb-12">
        <div>
          <h1 className="text-4xl md:text-5xl font-black font-anime uppercase tracking-tighter mb-2">
            My <span className="neon-text-purple">Watchlist</span>
          </h1>
          <p className="text-white/40 font-bold uppercase tracking-widest text-xs">You have {watchlistItems.length} titles saved</p>
        </div>
        <div className="flex gap-4">
          <Button variant="outline" size="sm">Sort by Recently Added</Button>
        </div>
      </div>

      <div className="space-y-6">
        {watchlistItems.map((anime, i) => (
          <motion.div
            key={anime.id}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: i * 0.1 }}
            className="group glass-card p-4 md:p-6 flex flex-col md:flex-row gap-8 items-center hover:neon-border-purple/30 transition-all"
          >
            <div className="relative w-full md:w-48 aspect-[2/3] rounded-xl overflow-hidden shrink-0">
              <img src={anime.coverImage} alt={anime.title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
              <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                <Play className="w-12 h-12 fill-white" />
              </div>
            </div>

            <div className="flex-1 space-y-4 text-center md:text-left w-full">
              <div className="flex flex-wrap items-center justify-center md:justify-start gap-3">
                <Badge variant="purple">{anime.status}</Badge>
                <div className="flex items-center gap-1 text-neon-blue text-sm font-bold">
                  <Clock className="w-4 h-4" />
                  <span>Next Episode in 2 days</span>
                </div>
              </div>
              <h2 className="text-2xl md:text-3xl font-black font-anime uppercase tracking-tighter">{anime.title}</h2>
              <p className="text-white/50 line-clamp-2 max-w-2xl">{anime.description}</p>

              <div className="flex flex-wrap items-center justify-center md:justify-start gap-4 pt-2">
                <Button glow className="gap-2">Continue Watching</Button>
                <Button variant="secondary" className="gap-2">Details</Button>
                <button className="p-3 rounded-lg text-white/30 hover:text-neon-crimson transition-colors">
                  <Trash2 className="w-5 h-5" />
                </button>
              </div>
            </div>

            <div className="hidden lg:flex flex-col items-end gap-2 shrink-0">
              <div className="text-right">
                <p className="text-white/40 text-xs font-bold uppercase tracking-widest mb-1">Progress</p>
                <p className="text-white font-black font-anime text-xl">04 / {anime.episodes_count}</p>
              </div>
              <div className="w-32 h-1.5 bg-white/10 rounded-full overflow-hidden">
                <div
                  className="h-full bg-neon-purple shadow-neon-purple"
                  style={{ width: `${(4 / anime.episodes_count) * 100}%` }}
                ></div>
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      {watchlistItems.length === 0 && (
        <div className="text-center py-40 glass-card">
          <Bookmark className="w-16 h-16 text-white/10 mx-auto mb-6" />
          <h3 className="text-2xl font-bold text-white/40 font-anime uppercase">Your watchlist is empty</h3>
          <Button variant="neon" className="mt-8">Discover Anime</Button>
        </div>
      )}
    </motion.div>
  );
};
