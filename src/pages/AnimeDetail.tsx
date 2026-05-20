import { useMemo, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Play, Plus, Star, Share2, ThumbsUp } from 'lucide-react';
import { animeData } from '../data/animeData';
import { Badge } from '../components/common/Badge';
import { Button } from '../components/common/Button';
import { AnimeSection } from '../components/home/AnimeSection';

export const AnimeDetail: React.FC = () => {
  const { id } = useParams<{ id: string }>();

  const anime = useMemo(() => {
    return animeData.find(a => a.id === id) || null;
  }, [id]);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [id]);

  if (!anime) return <div className="h-screen flex items-center justify-center">Loading...</div>;

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="relative pb-20"
    >
      {/* Banner Section */}
      <div className="relative h-[70vh] w-full overflow-hidden">
        <img
          src={anime.bannerImage}
          alt={anime.title}
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-background via-background/40 to-transparent"></div>
        <div className="absolute inset-0 bg-gradient-to-r from-background via-transparent to-transparent"></div>

        <div className="absolute bottom-0 left-0 right-0 max-w-7xl mx-auto px-4 md:px-6 pb-12">
          <div className="flex flex-col md:flex-row gap-8 items-end">
            {/* Poster */}
            <motion.div
              initial={{ y: 50, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              className="hidden md:block w-64 aspect-[2/3] rounded-2xl overflow-hidden border-4 border-glass-border shadow-2xl relative z-10"
            >
              <img src={anime.coverImage} alt={anime.title} className="w-full h-full object-cover" />
            </motion.div>

            {/* Basic Info */}
            <div className="flex-1 space-y-4">
              <div className="flex items-center gap-3">
                <Badge variant="purple">{anime.status}</Badge>
                <div className="flex items-center gap-1 text-neon-blue">
                  <Star className="w-4 h-4 fill-current" />
                  <span className="font-bold">{anime.rating}</span>
                </div>
              </div>
              <h1 className="text-4xl md:text-6xl font-black font-anime uppercase tracking-tighter">
                {anime.title}
              </h1>
              <p className="text-xl text-white/60 font-medium">{anime.japaneseTitle}</p>
              <div className="flex flex-wrap gap-4 pt-4">
                <Button size="lg" glow className="gap-2">
                  <Play className="w-5 h-5 fill-current" />
                  Watch Now
                </Button>
                <Button size="lg" variant="secondary" className="gap-2 backdrop-blur-xl">
                  <Plus className="w-5 h-5" />
                  Add to Watchlist
                </Button>
                <div className="flex gap-2">
                  <Button variant="outline" size="md" className="p-3"><Share2 className="w-5 h-5" /></Button>
                  <Button variant="outline" size="md" className="p-3"><ThumbsUp className="w-5 h-5" /></Button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 md:px-6 mt-12 grid grid-cols-1 lg:grid-cols-3 gap-12">
        {/* Main Content */}
        <div className="lg:col-span-2 space-y-12">
          {/* Description */}
          <section>
            <h2 className="text-2xl font-black font-anime uppercase tracking-tighter mb-6 flex items-center gap-3">
              <div className="w-1 h-6 bg-neon-purple shadow-neon-purple rounded-full"></div>
              Synopsis
            </h2>
            <p className="text-white/70 text-lg leading-relaxed">
              {anime.description}
            </p>
            <div className="flex flex-wrap gap-2 mt-6">
              {anime.genres.map(genre => (
                <Badge key={genre} variant="glass">{genre}</Badge>
              ))}
            </div>
          </section>

          {/* Trailer Player Placeholder */}
          <section>
            <h2 className="text-2xl font-black font-anime uppercase tracking-tighter mb-6 flex items-center gap-3">
              <div className="w-1 h-6 bg-neon-blue shadow-neon-blue rounded-full"></div>
              Official Trailer
            </h2>
            <div className="aspect-video w-full rounded-3xl overflow-hidden glass-card neon-border-blue/20">
              <iframe
                width="100%"
                height="100%"
                src={anime.trailerUrl}
                title="YouTube video player"
                frameBorder="0"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              ></iframe>
            </div>
          </section>

          {/* Episode List */}
          <section>
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-2xl font-black font-anime uppercase tracking-tighter flex items-center gap-3">
                <div className="w-1 h-6 bg-neon-crimson shadow-neon-crimson rounded-full"></div>
                Episodes
              </h2>
              <span className="text-white/40 font-bold uppercase tracking-widest text-xs">Total: {anime.episodes_count}</span>
            </div>
            <div className="space-y-4">
              {anime.episodes.map(episode => (
                <div key={episode.id} className="group glass-card p-4 flex gap-6 items-center hover:bg-white/5 transition-colors cursor-pointer">
                  <div className="relative w-48 aspect-video rounded-xl overflow-hidden shrink-0">
                    <img src={episode.thumbnail} alt="" className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
                    <div className="absolute inset-0 flex items-center justify-center bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity">
                      <Play className="w-8 h-8 fill-white" />
                    </div>
                    <div className="absolute bottom-2 right-2 bg-black/80 px-2 py-0.5 rounded text-[10px] font-bold">{episode.duration}</div>
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-1">
                      <span className="text-neon-purple font-black">EP {episode.number}</span>
                      <span className="w-1 h-1 bg-white/20 rounded-full"></span>
                      <span className="text-white/40 text-xs">{episode.airDate}</span>
                    </div>
                    <h4 className="text-white font-bold group-hover:text-neon-purple transition-colors">{episode.title}</h4>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* Recommended */}
          <AnimeSection title="Related Anime" animeList={animeData.slice(0, 4)} />
        </div>

        {/* Sidebar */}
        <div className="space-y-12">
          {/* Characters */}
          <section>
            <h2 className="text-xl font-black font-anime uppercase tracking-tighter mb-6">Characters</h2>
            <div className="space-y-4">
              {anime.characters.map(char => (
                <div key={char.id} className="glass-card p-3 flex gap-4 items-center">
                  <div className="w-14 h-14 rounded-xl overflow-hidden border border-glass-border">
                    <img src={char.image} alt={char.name} className="w-full h-full object-cover" />
                  </div>
                  <div>
                    <h4 className="text-white font-bold text-sm">{char.name}</h4>
                    <p className="text-white/40 text-xs">{char.role} · {char.voiceActor}</p>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* Details Card */}
          <section className="glass-card p-6 space-y-6">
            <h2 className="text-xl font-black font-anime uppercase tracking-tighter border-b border-glass-border pb-4">Information</h2>
            <div className="space-y-4">
              <div className="flex justify-between">
                <span className="text-white/40 text-sm">Type</span>
                <span className="text-white font-medium">TV Series</span>
              </div>
              <div className="flex justify-between">
                <span className="text-white/40 text-sm">Studio</span>
                <span className="text-white font-medium">{anime.studio}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-white/40 text-sm">Season</span>
                <span className="text-white font-medium">{anime.season} {anime.year}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-white/40 text-sm">Duration</span>
                <span className="text-white font-medium">24 min per ep</span>
              </div>
              <div className="flex justify-between">
                <span className="text-white/40 text-sm">Rating</span>
                <span className="text-white font-medium">PG-13</span>
              </div>
            </div>
          </section>

          {/* User Reviews Placeholder */}
          <section className="glass-card p-6">
            <h2 className="text-xl font-black font-anime uppercase tracking-tighter mb-6">User Reviews</h2>
            <div className="space-y-6">
              <div className="flex gap-4">
                <div className="w-10 h-10 rounded-full bg-neon-purple flex items-center justify-center font-bold">A</div>
                <div className="flex-1">
                  <h4 className="text-sm font-bold">AnimeLover99</h4>
                  <p className="text-xs text-white/50 mb-2">2 days ago</p>
                  <p className="text-sm text-white/70 line-clamp-2">This is absolutely mind-blowing. The animation quality is on another level!</p>
                </div>
              </div>
              <Button variant="outline" className="w-full">View All Reviews</Button>
            </div>
          </section>
        </div>
      </div>
    </motion.div>
  );
};
