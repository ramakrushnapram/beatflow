import type { Song, Album, Artist, Playlist } from '../types';

// Sample data with placeholder images and free sample audio
export const mockSongs: Song[] = [
  {
    id: '1',
    title: 'Neon Dreams',
    artist: 'Cyber Wave',
    album: 'Digital Horizon',
    duration: 245,
    coverUrl: 'https://picsum.photos/seed/neon1/300/300',
    audioUrl: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3',
    genre: 'Electronic',
    releaseYear: 2024,
  },
  {
    id: '2',
    title: 'Electric Soul',
    artist: 'Neon Pulse',
    album: 'Midnight City',
    duration: 198,
    coverUrl: 'https://picsum.photos/seed/electric2/300/300',
    audioUrl: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3',
    genre: 'Synthwave',
    releaseYear: 2024,
  },
  {
    id: '3',
    title: 'Stellar Journey',
    artist: 'Quantum Beat',
    album: 'Cosmic Vibes',
    duration: 312,
    coverUrl: 'https://picsum.photos/seed/stellar3/300/300',
    audioUrl: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3',
    genre: 'Ambient',
    releaseYear: 2023,
  },
  {
    id: '4',
    title: 'Rhythm of Night',
    artist: 'Night Riders',
    album: 'After Dark',
    duration: 267,
    coverUrl: 'https://picsum.photos/seed/rhythm4/300/300',
    audioUrl: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-4.mp3',
    genre: 'Electronic',
    releaseYear: 2024,
  },
  {
    id: '5',
    title: 'Digital Sunset',
    artist: 'Cyber Wave',
    album: 'Digital Horizon',
    duration: 223,
    coverUrl: 'https://picsum.photos/seed/digital5/300/300',
    audioUrl: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-5.mp3',
    genre: 'Synthpop',
    releaseYear: 2024,
  },
  {
    id: '6',
    title: 'Midnight Pulse',
    artist: 'Neon Pulse',
    album: 'Midnight City',
    duration: 289,
    coverUrl: 'https://picsum.photos/seed/midnight6/300/300',
    audioUrl: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-6.mp3',
    genre: 'Electronic',
    releaseYear: 2023,
  },
  {
    id: '7',
    title: 'Aurora Beats',
    artist: 'Quantum Beat',
    album: 'Cosmic Vibes',
    duration: 301,
    coverUrl: 'https://picsum.photos/seed/aurora7/300/300',
    audioUrl: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-7.mp3',
    genre: 'Ambient',
    releaseYear: 2024,
  },
  {
    id: '8',
    title: 'Neon Highway',
    artist: 'Night Riders',
    album: 'After Dark',
    duration: 256,
    coverUrl: 'https://picsum.photos/seed/highway8/300/300',
    audioUrl: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-8.mp3',
    genre: 'Synthwave',
    releaseYear: 2023,
  },
  {
    id: '9',
    title: 'Pixel Paradise',
    artist: 'Cyber Wave',
    album: 'Digital Horizon',
    duration: 278,
    coverUrl: 'https://picsum.photos/seed/pixel9/300/300',
    audioUrl: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-9.mp3',
    genre: 'Electronic',
    releaseYear: 2024,
  },
  {
    id: '10',
    title: 'Synthwave Sunset',
    artist: 'Neon Pulse',
    album: 'Midnight City',
    duration: 234,
    coverUrl: 'https://picsum.photos/seed/sunset10/300/300',
    audioUrl: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-10.mp3',
    genre: 'Synthwave',
    releaseYear: 2024,
  },

  // Telugu Songs
  {
    id: 't-1',
    title: 'Butta Bomma',
    artist: 'Armaan Malik, S. Thaman',
    album: 'Ala Vaikunthapurramuloo',
    duration: 185,
    coverUrl: 'https://upload.wikimedia.org/wikipedia/en/9/9d/Ala_Vaikunthapurramuloo.jpg',
    audioUrl: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3',
    genre: 'Telugu',
    releaseYear: 2020,
  },
  {
    id: 't-2',
    title: 'Samajavara',
    artist: 'Sid Sriram',
    album: 'Ala Vaikunthapurramuloo',
    duration: 248,
    coverUrl: 'https://upload.wikimedia.org/wikipedia/en/9/9d/Ala_Vaikunthapurramuloo.jpg',
    audioUrl: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3',
    genre: 'Telugu',
    releaseYear: 2020,
  },
  {
    id: 't-3',
    title: 'Ramuloo Ramula',
    artist: 'Anurag Kulkarni, Mangli',
    album: 'Ala Vaikunthapurramuloo',
    duration: 213,
    coverUrl: 'https://upload.wikimedia.org/wikipedia/en/9/9d/Ala_Vaikunthapurramuloo.jpg',
    audioUrl: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3',
    genre: 'Telugu',
    releaseYear: 2020,
  },
  {
    id: 't-4',
    title: 'Ee Maya Lo',
    artist: 'Devi Sri Prasad',
    album: 'iSmart Shankar',
    duration: 267,
    coverUrl: 'https://upload.wikimedia.org/wikipedia/en/thumb/5/5c/ISmart_Shankar_poster.jpg/300px-ISmart_Shankar_poster.jpg',
    audioUrl: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-4.mp3',
    genre: 'Telugu',
    releaseYear: 2019,
  },
  {
    id: 't-5',
    title: 'Khairiyat',
    artist: 'Arijit Singh',
    album: 'Arjun Reddy',
    duration: 256,
    coverUrl: 'https://upload.wikimedia.org/wikipedia/en/thumb/6/6a/Arjun_Reddy_poster.jpg/300px-Arjun_Reddy_poster.jpg',
    audioUrl: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-5.mp3',
    genre: 'Telugu',
    releaseYear: 2017,
  },
  {
    id: 't-6',
    title: 'Pilla Chao',
    artist: 'Nakash Aziz',
    album: 'RX 100',
    duration: 198,
    coverUrl: 'https://upload.wikimedia.org/wikipedia/en/thumb/d/d9/RX_100_poster.jpg/300px-RX_100_poster.jpg',
    audioUrl: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-6.mp3',
    genre: 'Telugu',
    releaseYear: 2018,
  },
  {
    id: 't-7',
    title: 'Premalekha',
    artist: 'Kaala Bhairava',
    album: 'Jersey',
    duration: 289,
    coverUrl: 'https://upload.wikimedia.org/wikipedia/en/thumb/3/3a/Jersey_Poster.jpg/300px-Jersey_Poster.jpg',
    audioUrl: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-7.mp3',
    genre: 'Telugu',
    releaseYear: 2019,
  },
  {
    id: 't-8',
    title: 'Nuvvu Veleno',
    artist: 'Karthik, Shreya Ghoshal',
    album: 'Life Is Beautiful',
    duration: 301,
    coverUrl: 'https://upload.wikimedia.org/wikipedia/en/thumb/7/7a/Life_Is_Beautiful_%282012_film%29.jpg/300px-Life_Is_Beautiful_%282012_film%29.jpg',
    audioUrl: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-8.mp3',
    genre: 'Telugu',
    releaseYear: 2012,
  },

  // 90s Telugu Classics
  {
    id: 't-90s-1',
    title: 'Priyurala',
    artist: 'S. P. Balasubrahmanyam, Chitra',
    album: 'Prema Khaidi',
    duration: 320,
    coverUrl: 'https://upload.wikimedia.org/wikipedia/en/thumb/9/93/Prema_Khaidi.jpg/300px-Prema_Khaidi.jpg',
    audioUrl: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-9.mp3',
    genre: 'Telugu',
    releaseYear: 1990,
  },
  {
    id: 't-90s-2',
    title: 'Aakasam Guntlo',
    artist: 'S. P. Balasubrahmanyam',
    album: 'Allari Mogudu',
    duration: 285,
    coverUrl: 'https://upload.wikimedia.org/wikipedia/en/thumb/8/85/Allari_Mogudu.jpg/300px-Allari_Mogudu.jpg',
    audioUrl: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-10.mp3',
    genre: 'Telugu',
    releaseYear: 1992,
  },
  {
    id: 't-90s-3',
    title: 'Chinuku Tadiki',
    artist: 'S. P. Balasubrahmanyam, K. S. Chithra',
    album: 'Aakhari Poratam',
    duration: 298,
    coverUrl: 'https://upload.wikimedia.org/wikipedia/en/thumb/2/2c/Aakhari_Poratam.jpg/300px-Aakhari_Poratam.jpg',
    audioUrl: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3',
    genre: 'Telugu',
    releaseYear: 1988,
  },

  // 2000s Telugu Hits
  {
    id: 't-2000s-1',
    title: 'Nuvvu Nenu',
    artist: 'K. S. Chithra, Udit Narayan',
    album: 'Nuvvu Nenu',
    duration: 310,
    coverUrl: 'https://upload.wikimedia.org/wikipedia/en/thumb/d/da/Nuvvu_Nenu.jpg/300px-Nuvvu_Nenu.jpg',
    audioUrl: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3',
    genre: 'Telugu',
    releaseYear: 2001,
  },
  {
    id: 't-2000s-2',
    title: 'Nuvve Nuvve',
    artist: 'Sonu Nigam, Sadhana Sargam',
    album: 'Nuvve Nuvve',
    duration: 295,
    coverUrl: 'https://upload.wikimedia.org/wikipedia/en/thumb/d/da/Nuvve_Nuvve.jpg/300px-Nuvve_Nuvve.jpg',
    audioUrl: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3',
    genre: 'Telugu',
    releaseYear: 2002,
  },
  {
    id: 't-2000s-3',
    title: 'Okkadu',
    artist: 'M. M. Keeravani',
    album: 'Okkadu',
    duration: 267,
    coverUrl: 'https://upload.wikimedia.org/wikipedia/en/thumb/d/da/Okkadu.jpg/300px-Okkadu.jpg',
    audioUrl: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-4.mp3',
    genre: 'Telugu',
    releaseYear: 2003,
  },
  {
    id: 't-2000s-4',
    title: 'Varsham',
    artist: 'Devi Sri Prasad',
    album: 'Varsham',
    duration: 245,
    coverUrl: 'https://upload.wikimedia.org/wikipedia/en/thumb/e/e2/Varsham_poster.jpg/300px-Varsham_poster.jpg',
    audioUrl: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-5.mp3',
    genre: 'Telugu',
    releaseYear: 2004,
  },

  // Famous English Love Songs
  {
    id: 'en-love-1',
    title: 'Perfect',
    artist: 'Ed Sheeran',
    album: 'Divide',
    duration: 263,
    coverUrl: 'https://upload.wikimedia.org/wikipedia/en/1/1e/Ed_Sheeran_-_Divide_%28%2B%29.png',
    audioUrl: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-6.mp3',
    genre: 'Pop',
    releaseYear: 2017,
  },
  {
    id: 'en-love-2',
    title: 'Thinking Out Loud',
    artist: 'Ed Sheeran',
    album: 'X',
    duration: 281,
    coverUrl: 'https://upload.wikimedia.org/wikipedia/en/5/5a/Ed_Sheeran_-_x_%28%2B%29.png',
    audioUrl: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-7.mp3',
    genre: 'Pop',
    releaseYear: 2014,
  },
  {
    id: 'en-love-3',
    title: 'All of Me',
    artist: 'John Legend',
    album: 'Love in the Future',
    duration: 269,
    coverUrl: 'https://upload.wikimedia.org/wikipedia/en/6/60/John_Legend_-_Love_in_the_Future_%28Official_Album_Cover%29.png',
    audioUrl: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-8.mp3',
    genre: 'R&B',
    releaseYear: 2013,
  },
  {
    id: 'en-love-4',
    title: 'Crazy in Love',
    artist: 'Beyoncé ft. Jay-Z',
    album: "Dangerously in Love",
    duration: 222,
    coverUrl: 'https://upload.wikimedia.org/wikipedia/en/1/1f/Beyonc%C3%A9_-_Dangerously_in_Love.png',
    audioUrl: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-9.mp3',
    genre: 'R&B',
    releaseYear: 2003,
  },
  {
    id: 'en-love-5',
    title: 'My Heart Will Go On',
    artist: 'Céline Dion',
    album: "Let's Talk About Love",
    duration: 274,
    coverUrl: 'https://upload.wikimedia.org/wikipedia/en/d/df/My_Heart_Will_Go_On.png',
    audioUrl: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-10.mp3',
    genre: 'Pop',
    releaseYear: 1997,
  },
  {
    id: 'en-love-6',
    title: 'I Will Always Love You',
    artist: 'Whitney Houston',
    album: 'The Bodyguard',
    duration: 276,
    coverUrl: 'https://upload.wikimedia.org/wikipedia/en/5/5b/I_Will_Always_Love_You_%28soundtrack%29.png',
    audioUrl: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3',
    genre: 'Pop',
    releaseYear: 1992,
  },
];

export const mockAlbums: Album[] = [
  {
    id: 'album1',
    title: 'Digital Horizon',
    artist: 'Cyber Wave',
    coverUrl: 'https://picsum.photos/seed/digitalhorizon/300/300',
    releaseYear: 2024,
    songs: mockSongs.filter(s => s.album === 'Digital Horizon'),
  },
  {
    id: 'album2',
    title: 'Midnight City',
    artist: 'Neon Pulse',
    coverUrl: 'https://picsum.photos/seed/midnightcity/300/300',
    releaseYear: 2024,
    songs: mockSongs.filter(s => s.album === 'Midnight City'),
  },
  {
    id: 'album3',
    title: 'Cosmic Vibes',
    artist: 'Quantum Beat',
    coverUrl: 'https://picsum.photos/seed/cosmicvibes/300/300',
    releaseYear: 2023,
    songs: mockSongs.filter(s => s.album === 'Cosmic Vibes'),
  },
  {
    id: 'album4',
    title: 'After Dark',
    artist: 'Night Riders',
    coverUrl: 'https://picsum.photos/seed/afterdark/300/300',
    releaseYear: 2023,
    songs: mockSongs.filter(s => s.album === 'After Dark'),
  },
  // Telugu Albums
  {
    id: 'telugu-album1',
    title: 'Ala Vaikunthapurramuloo',
    artist: 'S. Thaman',
    coverUrl: 'https://upload.wikimedia.org/wikipedia/en/9/9d/Ala_Vaikunthapurramuloo.jpg',
    releaseYear: 2020,
    songs: mockSongs.filter(s => s.album === 'Ala Vaikunthapurramuloo'),
  },
  {
    id: 'telugu-album2',
    title: 'Arjun Reddy',
    artist: 'Radhan',
    coverUrl: 'https://upload.wikimedia.org/wikipedia/en/thumb/6/6a/Arjun_Reddy_poster.jpg/300px-Arjun_Reddy_poster.jpg',
    releaseYear: 2017,
    songs: mockSongs.filter(s => s.album === 'Arjun Reddy'),
  },
  {
    id: 'telugu-album3',
    title: 'iSmart Shankar',
    artist: 'Devi Sri Prasad',
    coverUrl: 'https://upload.wikimedia.org/wikipedia/en/thumb/5/5c/ISmart_Shankar_poster.jpg/300px-ISmart_Shankar_poster.jpg',
    releaseYear: 2019,
    songs: mockSongs.filter(s => s.album === 'iSmart Shankar'),
  },
  {
    id: 'telugu-album4',
    title: 'RX 100',
    artist: 'Chaitan Bharadwaj',
    coverUrl: 'https://upload.wikimedia.org/wikipedia/en/thumb/d/d9/RX_100_poster.jpg/300px-RX_100_poster.jpg',
    releaseYear: 2018,
    songs: mockSongs.filter(s => s.album === 'RX 100'),
  },
  {
    id: 'telugu-album5',
    title: 'Jersey',
    artist: 'Anirudh Ravichander',
    coverUrl: 'https://upload.wikimedia.org/wikipedia/en/thumb/3/3a/Jersey_Poster.jpg/300px-Jersey_Poster.jpg',
    releaseYear: 2019,
    songs: mockSongs.filter(s => s.album === 'Jersey'),
  },
];

export const mockArtists: Artist[] = [
  {
    id: 'artist1',
    name: 'Cyber Wave',
    imageUrl: 'https://picsum.photos/seed/cyberwave/300/300',
    genre: 'Electronic',
    monthlyListeners: 1250000,
  },
  {
    id: 'artist2',
    name: 'Neon Pulse',
    imageUrl: 'https://picsum.photos/seed/neonpulse/300/300',
    genre: 'Synthwave',
    monthlyListeners: 890000,
  },
  {
    id: 'artist3',
    name: 'Quantum Beat',
    imageUrl: 'https://picsum.photos/seed/quantumbeat/300/300',
    genre: 'Ambient',
    monthlyListeners: 520000,
  },
  {
    id: 'artist4',
    name: 'Night Riders',
    imageUrl: 'https://picsum.photos/seed/nightriders/300/300',
    genre: 'Electronic',
    monthlyListeners: 780000,
  },
  // Telugu Artists
  {
    id: 'telugu-artist1',
    name: 'Armaan Malik',
    imageUrl: 'https://ui-avatars.com/api/?name=Armaan+Malik&background=random&size=300',
    genre: 'Telugu',
    monthlyListeners: 3500000,
  },
  {
    id: 'telugu-artist2',
    name: 'Sid Sriram',
    imageUrl: 'https://ui-avatars.com/api/?name=Sid+Sriram&background=random&size=300',
    genre: 'Telugu',
    monthlyListeners: 2800000,
  },
  {
    id: 'telugu-artist3',
    name: 'Devi Sri Prasad',
    imageUrl: 'https://ui-avatars.com/api/?name=Devi+Sri+Prasad&background=random&size=300',
    genre: 'Telugu',
    monthlyListeners: 4200000,
  },
  {
    id: 'telugu-artist4',
    name: 'Anurag Kulkarni',
    imageUrl: 'https://ui-avatars.com/api/?name=Anurag+Kulkarni&background=random&size=300',
    genre: 'Telugu',
    monthlyListeners: 1500000,
  },
];

export const mockPlaylists: Playlist[] = [
  {
    id: 'playlist1',
    name: 'Late Night Vibes',
    description: 'Perfect for those midnight coding sessions',
    coverUrl: 'https://picsum.photos/seed/late night/300/300',
    songs: mockSongs.slice(0, 5),
    createdAt: new Date('2024-01-15'),
    updatedAt: new Date('2024-02-20'),
  },
  {
    id: 'playlist2',
    name: 'Workout Energy',
    description: 'High energy beats to boost your workout',
    coverUrl: 'https://picsum.photos/seed/workout/300/300',
    songs: mockSongs.slice(3, 8),
    createdAt: new Date('2024-02-01'),
    updatedAt: new Date('2024-02-25'),
  },
  {
    id: 'playlist3',
    name: 'Chill Study Session',
    description: 'Relaxing ambient sounds for concentration',
    coverUrl: 'https://picsum.photos/seed/study/300/300',
    songs: mockSongs.slice(5, 10),
    createdAt: new Date('2024-01-20'),
    updatedAt: new Date('2024-02-15'),
  },
];

// Helper functions
export const getSongById = (id: string): Song | undefined => {
  return mockSongs.find(song => song.id === id);
};

export const getAlbumById = (id: string): Album | undefined => {
  return mockAlbums.find(album => album.id === id);
};

export const getArtistById = (id: string): Artist | undefined => {
  return mockArtists.find(artist => artist.id === id);
};

export const getPlaylistById = (id: string): Playlist | undefined => {
  return mockPlaylists.find(playlist => playlist.id === id);
};

export const searchSongs = (query: string): Song[] => {
  const lowerQuery = query.toLowerCase();
  return mockSongs.filter(
    song =>
      song.title.toLowerCase().includes(lowerQuery) ||
      song.artist.toLowerCase().includes(lowerQuery) ||
      song.album.toLowerCase().includes(lowerQuery) ||
      song.genre.toLowerCase().includes(lowerQuery)
  );
};

export const getSongsByGenre = (genre: string): Song[] => {
  return mockSongs.filter(song => song.genre === genre);
};

export const getFeaturedSongs = (): Song[] => {
  return mockSongs.slice(0, 6);
};

export const getTrendingSongs = (): Song[] => {
  return [...mockSongs].sort(() => Math.random() - 0.5).slice(0, 8);
};

export const getSongsByDecade = (decade: number): Song[] => {
  const startYear = decade;
  const endYear = decade + 9;
  return mockSongs.filter(song => song.releaseYear >= startYear && song.releaseYear <= endYear);
};

export const getLatestSongs = (limit: number = 10): Song[] => {
  return [...mockSongs]
    .sort((a, b) => b.releaseYear - a.releaseYear)
    .slice(0, limit);
};

export const getTopRatedSongs = (ratings: Record<string, number>, limit: number = 10): Song[] => {
  return [...mockSongs]
    .map(song => ({ song, rating: ratings[song.id] || 0 }))
    .filter(item => item.rating >= 3) // Only show songs with rating >= 3
    .sort((a, b) => b.rating - a.rating)
    .slice(0, limit)
    .map(item => item.song);
};

export const getEnglishLoveSongs = (): Song[] => {
  return mockSongs.filter(song => song.genre === 'Pop' || song.genre === 'R&B');
};

export const getTeluguSongsByDecade = (decade: number): Song[] => {
  return getSongsByDecade(decade).filter(song => song.genre === 'Telugu');
};
