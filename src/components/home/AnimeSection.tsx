import { ChevronRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Swiper, SwiperSlide } from 'swiper/react';
import { FreeMode, Mousewheel } from 'swiper/modules';
import type { Anime } from '../../types/anime';
import { AnimeCard } from './AnimeCard';

import 'swiper/css';
import 'swiper/css/free-mode';

interface AnimeSectionProps {
  title: string;
  animeList: Anime[];
  viewAllLink?: string;
}

export const AnimeSection: React.FC<AnimeSectionProps> = ({ title, animeList, viewAllLink = '#' }) => {
  return (
    <div className="py-10">
      <div className="flex items-center justify-between mb-8">
        <div className="flex items-center gap-4">
          <div className="w-1 h-8 bg-neon-purple shadow-neon-purple rounded-full"></div>
          <h2 className="text-2xl font-black font-anime uppercase tracking-tighter text-white">
            {title}
          </h2>
        </div>
        <Link
          to={viewAllLink}
          className="group flex items-center gap-1 text-white/50 hover:text-neon-purple transition-colors text-sm font-bold uppercase tracking-widest"
        >
          View All
          <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
        </Link>
      </div>

      <Swiper
        modules={[FreeMode, Mousewheel]}
        spaceBetween={20}
        slidesPerView={'auto'}
        freeMode={true}
        mousewheel={{ forceToAxis: true }}
        className="overflow-visible!"
      >
        {animeList.map((anime) => (
          <SwiperSlide key={anime.id} className="w-[200px] md:w-[240px]">
            <AnimeCard anime={anime} />
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  );
};
