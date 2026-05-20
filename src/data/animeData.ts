import type { Anime } from '../types/anime';

export const animeData: Anime[] = [
  {
    id: '1',
    title: 'Cyberpunk: Edgerunners',
    japaneseTitle: 'サイバーパンク エッジランナーズ',
    description: 'In a dystopia riddled with corruption and cybernetic implants, a talented but reckless street kid strives to become a mercenary outlaw—an edgerunner.',
    rating: 8.6,
    year: 2022,
    season: 'Fall',
    episodes_count: 10,
    genres: ['Action', 'Sci-Fi', 'Psychological'],
    bannerImage: 'https://images.alphacoders.com/126/1266567.jpg',
    coverImage: 'https://m.media-amazon.com/images/M/MV5BYmZmZTA1NzMtZmJlOC00ZmI1LWI1ZDYtZTI4ZjRhNTZkZTU2XkEyXkFqcGdeQXVyMDM2NDM2MQ@@._V1_.jpg',
    trailerUrl: 'https://www.youtube.com/embed/ARL_JWwKdMs',
    status: 'Completed',
    studio: 'Studio Trigger',
    characters: [
      { id: 'c1', name: 'David Martinez', role: 'Main', image: 'https://static.wikia.nocookie.net/cyberpunk/images/1/14/David_Martinez_Edgerunners.png', voiceActor: 'KENN' },
      { id: 'c2', name: 'Lucy', role: 'Main', image: 'https://static.wikia.nocookie.net/cyberpunk/images/a/a2/Lucy_Edgerunners.png', voiceActor: 'Aoi Yuki' }
    ],
    episodes: [
      { id: 'e1', number: 1, title: 'Let You Down', duration: '24m', thumbnail: 'https://images.alphacoders.com/126/1266567.jpg', airDate: '2022-09-13' },
      { id: 'e2', number: 2, title: 'Like A Boy', duration: '25m', thumbnail: 'https://images.alphacoders.com/126/1266567.jpg', airDate: '2022-09-13' }
    ]
  },
  {
    id: '2',
    title: 'Solo Leveling',
    japaneseTitle: '俺だけレベルアップな件',
    description: 'In a world where hunters, humans who possess magical abilities, must battle deadly monsters to protect mankind from certain annihilation, a notoriously weak hunter named Sung Jinwoo finds himself in a seemingly endless struggle for survival.',
    rating: 8.5,
    year: 2024,
    season: 'Winter',
    episodes_count: 12,
    genres: ['Action', 'Adventure', 'Fantasy'],
    bannerImage: 'https://images.alphacoders.com/131/1316523.jpeg',
    coverImage: 'https://m.media-amazon.com/images/M/MV5BN2E5NjNhZDctNzM5OC00MTE2LWJjYTgtYzA4ZDI1NTA5ZGMwXkEyXkFqcGdeQXVyMDM2NDM2MQ@@._V1_.jpg',
    trailerUrl: 'https://www.youtube.com/embed/W_UonX80G00',
    status: 'Ongoing',
    studio: 'A-1 Pictures',
    characters: [
      { id: 'c3', name: 'Sung Jinwoo', role: 'Main', image: 'https://static.wikia.nocookie.net/solo-leveling/images/7/7b/Sung_Jin-Woo_anime.png', voiceActor: 'Taito Ban' }
    ],
    episodes: [
      { id: 'e3', number: 1, title: 'I\'m Used to It', duration: '24m', thumbnail: 'https://images.alphacoders.com/131/1316523.jpeg', airDate: '2024-01-07' }
    ]
  },
  {
    id: '3',
    title: 'Demon Slayer',
    japaneseTitle: '鬼滅の刃',
    description: 'A family is attacked by demons and only two members survive - Tanjiro and his sister Nezuko, who is turning into a demon slowly. Tanjiro sets out to become a demon slayer to avenge his family and cure his sister.',
    rating: 8.7,
    year: 2019,
    season: 'Spring',
    episodes_count: 26,
    genres: ['Action', 'Fantasy', 'Adventure'],
    bannerImage: 'https://images.alphacoders.com/105/1059345.jpg',
    coverImage: 'https://m.media-amazon.com/images/M/MV5BZjZjNzI5MDctY2Y4YS00NmM4LTlhY2ItY2ExZTgzMDMzZTUxXkEyXkFqcGdeQXVyNjAwNDUxODI@._V1_.jpg',
    trailerUrl: 'https://www.youtube.com/embed/VQGCKyvzIM4',
    status: 'Ongoing',
    studio: 'ufotable',
    characters: [
      { id: 'c4', name: 'Tanjiro Kamado', role: 'Main', image: 'https://static.wikia.nocookie.net/kimetsu-no-yaiba/images/d/d4/Tanjiro_Anime.png', voiceActor: 'Natsuki Hanae' }
    ],
    episodes: [
      { id: 'e4', number: 1, title: 'Cruelty', duration: '24m', thumbnail: 'https://images.alphacoders.com/105/1059345.jpg', airDate: '2019-04-06' }
    ]
  },
  {
    id: '4',
    title: 'Oshi no Ko',
    japaneseTitle: '【推しの子】',
    description: 'Dr. Goro is reborn as the son of the young starlet Ai Hoshino after her delusional stalker murders him. Now, he wants to help his new mother rise to the top, but what can a child do about the dark underbelly of the entertainment industry?',
    rating: 8.4,
    year: 2023,
    season: 'Spring',
    episodes_count: 11,
    genres: ['Drama', 'Mystery', 'Supernatural'],
    bannerImage: 'https://images.alphacoders.com/130/1307684.png',
    coverImage: 'https://m.media-amazon.com/images/M/MV5BMmMzYzE2N2UtYjE4Zi00OTljLTk1Y2MtYTUzN2ZiZDA2M2FiXkEyXkFqcGdeQXVyMTUzMTg2ODkz._V1_.jpg',
    trailerUrl: 'https://www.youtube.com/embed/gKfV0G5pS7g',
    status: 'Ongoing',
    studio: 'Doga Kobo',
    characters: [
      { id: 'c5', name: 'Ai Hoshino', role: 'Main', image: 'https://static.wikia.nocookie.net/oshinoko/images/7/7b/Ai_Hoshino_Anime.png', voiceActor: 'Rie Takahashi' }
    ],
    episodes: [
      { id: 'e5', number: 1, title: 'Mother and Children', duration: '82m', thumbnail: 'https://images.alphacoders.com/130/1307684.png', airDate: '2023-04-12' }
    ]
  }
];
