import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay, Pagination, EffectFade } from 'swiper/modules';
import { motion, AnimatePresence } from 'framer-motion';
import { Play, Info, Star, Calendar } from 'lucide-react';
import { animeData } from '../../data/animeData';
import { Button } from '../common/Button';
import { Badge } from '../common/Badge';

import 'swiper/css';
import 'swiper/css/pagination';
import 'swiper/css/effect-fade';

export const Hero: React.FC = () => {
  const heroAnime = animeData.slice(0, 4);

  return (
    <section className="relative w-full h-screen overflow-hidden">
      <Swiper
        modules={[Autoplay, Pagination, EffectFade]}
        effect="fade"
        speed={1500}
        autoplay={{ delay: 10000, disableOnInteraction: false }}
        pagination={{ clickable: true }}
        loop={true}
        className="w-full h-full"
      >
        {heroAnime.map((anime) => (
          <SwiperSlide key={anime.id} className="relative w-full h-full overflow-hidden">
            {/* Background Video/Image */}
            <div className="absolute inset-0">
              <motion.img
                initial={{ scale: 1.1 }}
                animate={{ scale: 1 }}
                transition={{ duration: 1.5 }}
                src={anime.bannerImage}
                alt={anime.title}
                className="w-full h-full object-cover transform scale-105 animate-slow-zoom"
              />
              <div className="absolute inset-0 bg-gradient-to-r from-background via-background/60 to-transparent"></div>
              <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent"></div>
            </div>

            {/* Content */}
            <div className="relative h-full max-w-7xl mx-auto px-4 md:px-6 flex flex-col justify-center pt-20">
              <AnimatePresence mode="wait">
                <motion.div
                  key={anime.id}
                  initial={{ opacity: 0, x: -50 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.8, ease: "easeOut" }}
                  className="max-w-2xl space-y-6"
                >
                  <div className="flex items-center gap-3">
                    <Badge variant="purple" className="animate-glow-pulse">Trending Now</Badge>
                    <div className="flex items-center gap-1 text-neon-blue">
                      <Star className="w-4 h-4 fill-current" />
                      <span className="text-sm font-bold">{anime.rating}</span>
                    </div>
                    <div className="flex items-center gap-1 text-white/60">
                      <Calendar className="w-4 h-4" />
                      <span className="text-sm font-medium">{anime.year}</span>
                    </div>
                  </div>

                  <h1 className="text-5xl md:text-8xl font-black font-anime uppercase tracking-tighter leading-[0.9] drop-shadow-[0_0_20px_rgba(157,78,221,0.3)]">
                    {anime.title.split(':').map((part, i) => (
                      <span key={i} className={i === 1 ? 'block text-neon-purple' : 'block'}>{part}</span>
                    ))}
                  </h1>

                  <p className="text-white/60 text-lg line-clamp-3 leading-relaxed max-w-xl border-l-2 border-neon-purple/30 pl-6">
                    {anime.description}
                  </p>

                  <div className="flex flex-wrap items-center gap-4 pt-4">
                    <Button size="lg" glow className="gap-2 group">
                      <Play className="w-5 h-5 fill-current group-hover:scale-110 transition-transform" />
                      Watch Trailer
                    </Button>
                    <Button size="lg" variant="secondary" className="gap-2 backdrop-blur-xl border border-white/10 hover:border-neon-purple/50">
                      <Info className="w-5 h-5" />
                      More Details
                    </Button>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>

            {/* Interactive Float Element */}
            <motion.div
              initial={{ opacity: 0, rotate: 10, y: 100 }}
              animate={{ opacity: 1, rotate: 3, y: 0 }}
              transition={{ duration: 1.2, delay: 0.5, type: "spring" }}
              className="absolute right-20 top-1/2 -translate-y-1/2 hidden xl:block"
            >
              <div className="glass-card p-1 w-72 transform-gpu hover:rotate-0 hover:scale-105 transition-all duration-700 shadow-2xl">
                <div className="relative aspect-[2/3] rounded-lg overflow-hidden">
                  <img src={anime.coverImage} alt="" className="w-full h-full object-cover" />
                  <div className="absolute inset-0 bg-gradient-to-t from-background to-transparent opacity-60" />
                </div>
              </div>
              <div className="absolute -bottom-6 -left-6 glass-card px-6 py-4 animate-float">
                <p className="text-neon-blue font-black font-anime text-xl">#0{anime.id}</p>
                <p className="text-[10px] text-white/50 uppercase tracking-[0.2em]">Ranked High</p>
              </div>
            </motion.div>
          </SwiperSlide>
        ))}
      </Swiper>

      {/* Scroll Indicator */}
      <motion.div
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 z-30 flex flex-col items-center gap-2"
      >
        <div className="w-[1px] h-12 bg-gradient-to-b from-transparent via-neon-purple to-transparent" />
        <span className="text-[10px] uppercase tracking-[0.3em] text-white/40 font-bold">Scroll</span>
      </motion.div>
    </section>
  );
};
