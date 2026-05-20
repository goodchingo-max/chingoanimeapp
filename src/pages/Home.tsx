import { Hero } from '../components/home/Hero';
import { AnimeSection } from '../components/home/AnimeSection';
import { animeData } from '../data/animeData';
import { motion } from 'framer-motion';

export const Home: React.FC = () => {
  const trending = [...animeData].sort((a, b) => b.rating - a.rating);
  const seasonal = animeData.filter(a => a.year === 2024 || a.status === 'Ongoing');
  const action = animeData.filter(a => a.genres.includes('Action'));

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="relative"
    >
      <Hero />

      <div className="max-w-7xl mx-auto px-4 md:px-6 -mt-32 relative z-20 pb-20">
        <AnimeSection
          title="Trending Now"
          animeList={trending}
          viewAllLink="/trending"
        />

        <AnimeSection
          title="Top Rated This Season"
          animeList={seasonal}
          viewAllLink="/new-season"
        />

        {/* Mid-section Banner */}
        <div className="my-16 relative rounded-3xl overflow-hidden h-[300px] group">
          <img
            src="https://images.alphacoders.com/132/1323348.png"
            alt="Promotion"
            className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-background via-transparent to-transparent"></div>
          <div className="absolute inset-0 flex flex-col justify-center px-12">
            <h3 className="text-4xl font-black font-anime uppercase tracking-tighter mb-4">
              Unlock the <span className="neon-text-purple">Premium</span> Experience
            </h3>
            <p className="text-white/60 max-w-md mb-8">
              Watch your favorite anime in 4K with zero ads. Start your free trial today.
            </p>
            <button className="bg-neon-purple w-fit px-8 py-3 rounded-lg font-bold shadow-neon-purple hover:scale-105 transition-transform">
              Upgrade Now
            </button>
          </div>
        </div>

        <AnimeSection
          title="Must Watch Action"
          animeList={action}
          viewAllLink="/genres?type=action"
        />

        <AnimeSection
          title="Recommended For You"
          animeList={[...animeData].reverse()}
          viewAllLink="/trending"
        />
      </div>
    </motion.div>
  );
};
