export interface Character {
  id: string;
  name: string;
  role: 'Main' | 'Supporting';
  image: string;
  voiceActor: string;
}

export interface Episode {
  id: string;
  number: number;
  title: string;
  duration: string;
  thumbnail: string;
  airDate: string;
}

export interface Anime {
  id: string;
  title: string;
  japaneseTitle?: string;
  description: string;
  rating: number;
  year: number;
  season: 'Spring' | 'Summer' | 'Fall' | 'Winter';
  episodes_count: number;
  genres: string[];
  bannerImage: string;
  coverImage: string;
  trailerUrl: string;
  status: 'Ongoing' | 'Completed';
  studio: string;
  characters: Character[];
  episodes: Episode[];
}
