import type { Song, Album, Artist } from '../types';

// iTunes Search API - Free, no API key required
const ITUNES_API_BASE = 'https://itunes.apple.com/search';

interface ITunesTrack {
  trackId: number;
  trackName: string;
  artistName: string;
  collectionName: string;
  artworkUrl100: string;
  artworkUrl600: string;
  previewUrl: string;
  trackTimeMillis: number;
  collectionId: number;
  primaryGenreName: string;
  releaseDate: string;
  country: string;
}

interface ITunesResponse {
  resultCount: number;
  results: ITunesTrack[];
}

// Telugu-specific custom songs database (free audio sources)
const TELUGU_SONGS_DATABASE: Song[] = [
  {
    id: 'telugu-1',
    title: 'Butta Bomma',
    artist: 'Armaan Malik, S. Thaman',
    album: 'Ala Vaikunthapurramuloo',
    duration: 185,
    coverUrl: 'https://upload.wikimedia.org/wikipedia/en/9/9d/Ala_Vaikunthapurramuloo.jpg',
    audioUrl: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3', // Placeholder - replace with actual
    genre: 'Telugu',
    releaseYear: 2020,
  },
  {
    id: 'telugu-2',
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
    id: 'telugu-3',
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
    id: 'telugu-4',
    title: ' eeM talay',
    artist: 'Devi Sri Prasad',
    album: 'iSmart Shankar',
    duration: 267,
    coverUrl: 'https://upload.wikimedia.org/wikipedia/en/thumb/5/5c/ISmart_Shankar_poster.jpg/220px-ISmart_Shankar_poster.jpg',
    audioUrl: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-4.mp3',
    genre: 'Telugu',
    releaseYear: 2019,
  },
  {
    id: 'telugu-5',
    title: 'Khairiyat',
    artist: 'Arijit Singh',
    album: 'Arjun Reddy',
    duration: 256,
    coverUrl: 'https://upload.wikimedia.org/wikipedia/en/thumb/6/6a/Arjun_Reddy_poster.jpg/220px-Arjun_Reddy_poster.jpg',
    audioUrl: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-5.mp3',
    genre: 'Telugu',
    releaseYear: 2017,
  },
  {
    id: 'telugu-6',
    title: 'Pilla Chao',
    artist: 'Nakash Aziz',
    album: 'RX 100',
    duration: 198,
    coverUrl: 'https://upload.wikimedia.org/wikipedia/en/thumb/d/d9/RX_100_poster.jpg/220px-RX_100_poster.jpg',
    audioUrl: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-6.mp3',
    genre: 'Telugu',
    releaseYear: 2018,
  },
  {
    id: 'telugu-7',
    title: 'Premalekha',
    artist: 'Kaala Bhairava',
    album: 'Jersey',
    duration: 289,
    coverUrl: 'https://upload.wikimedia.org/wikipedia/en/thumb/3/3a/Jersey_Poster.jpg/220px-Jersey_Poster.jpg',
    audioUrl: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-7.mp3',
    genre: 'Telugu',
    releaseYear: 2019,
  },
  {
    id: 'telugu-8',
    title: 'Nuvvu Veleno',
    artist: 'Karthik, Shreya Ghoshal',
    album: 'Life Is Beautiful',
    duration: 301,
    coverUrl: 'https://upload.wikimedia.org/wikipedia/en/thumb/7/7a/Life_Is_Beautiful_%282012_film%29.jpg/220px-Life_Is_Beautiful_%282012_film%29.jpg',
    audioUrl: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-8.mp3',
    genre: 'Telugu',
    releaseYear: 2012,
  },
];

export const musicAPI = {
  // Search Telugu songs from iTunes API
  async searchTeluguSongs(query: string, limit: number = 20): Promise<Song[]> {
    try {
      const encodedQuery = encodeURIComponent(`${query} telugu songs`);
      const response = await fetch(
        `${ITUNES_API_BASE}?term=${encodedQuery}&media=music&entity=song&country=IN&limit=${limit}`
      );

      if (!response.ok) {
        throw new Error(`iTunes API error: ${response.status}`);
      }

      const data: ITunesResponse = await response.json();

      return data.results.map((track): Song => ({
        id: `itunes-${track.trackId}`,
        title: track.trackName,
        artist: track.artistName,
        album: track.collectionName,
        duration: Math.floor(track.trackTimeMillis / 1000),
        coverUrl: track.artworkUrl600.replace('100x100', '600x600'),
        audioUrl: track.previewUrl,
        genre: track.primaryGenreName,
        releaseYear: new Date(track.releaseDate).getFullYear(),
      }));
    } catch (error) {
      console.error('Error fetching from iTunes API:', error);
      return [];
    }
  },

  // Get popular Telugu songs by genre
  async getTeluguSongsByGenre(genre: string = 'Telugu', limit: number = 30): Promise<Song[]> {
    try {
      const response = await fetch(
        `${ITUNES_API_BASE}?term=telugu ${genre}&media=music&entity=song&country=IN&limit=${limit}`
      );

      if (!response.ok) {
        throw new Error(`iTunes API error: ${response.status}`);
      }

      const data: ITunesResponse = await response.json();

      // If we get results from iTunes, return them
      if (data.resultCount > 0) {
        return data.results.map((track): Song => ({
          id: `itunes-${track.trackId}`,
          title: track.trackName,
          artist: track.artistName,
          album: track.collectionName,
          duration: Math.floor(track.trackTimeMillis / 1000),
          coverUrl: track.artworkUrl600.replace('100x100', '600x600'),
          audioUrl: track.previewUrl,
          genre: track.primaryGenreName,
          releaseYear: new Date(track.releaseDate).getFullYear(),
        }));
      }

      // Fallback to our custom database
      console.log('No iTunes results, using custom Telugu database');
      return TELUGU_SONGS_DATABASE;
    } catch (error) {
      console.error('Error fetching Telugu songs:', error);
      return TELUGU_SONGS_DATABASE;
    }
  },

  // Get top Telugu albums
  async getTeluguAlbums(limit: number = 15): Promise<Album[]> {
    try {
      const response = await fetch(
        `${ITUNES_API_BASE}?term=telugu&media=music&entity=album&country=IN&limit=${limit}`
      );

      if (!response.ok) {
        throw new Error(`iTunes API error: ${response.status}`);
      }

      const data: ITunesResponse = await response.json();

      // Group tracks by album
      const albumMap = new Map<string, ITunesTrack[]>();

      for (const track of data.results) {
        const albumId = String(track.collectionId);
        if (!albumMap.has(albumId)) {
          albumMap.set(albumId, []);
        }
        albumMap.get(albumId)!.push(track);
      }

      return Array.from(albumMap.entries()).map(([albumId, tracks]): Album => {
        const firstTrack = tracks[0];
        const songs: Song[] = tracks.map((track): Song => ({
          id: `itunes-${track.trackId}`,
          title: track.trackName,
          artist: track.artistName,
          album: track.collectionName,
          duration: Math.floor(track.trackTimeMillis / 1000),
          coverUrl: firstTrack.artworkUrl600.replace('100x100', '600x600'),
          audioUrl: track.previewUrl,
          genre: track.primaryGenreName,
          releaseYear: new Date(track.releaseDate).getFullYear(),
        }));

        return {
          id: `album-${albumId}`,
          title: firstTrack.collectionName,
          artist: firstTrack.artistName,
          coverUrl: firstTrack.artworkUrl600.replace('100x100', '600x600'),
          releaseYear: new Date(firstTrack.releaseDate).getFullYear(),
          songs,
        };
      });
    } catch (error) {
      console.error('Error fetching Telugu albums:', error);
      return [];
    }
  },

  // Get Telugu artists
  async getTeluguArtists(limit: number = 20): Promise<Artist[]> {
    try {
      const response = await fetch(
        `${ITUNES_API_BASE}?term=telugu&media=music&entity=musicArtist&country=IN&limit=${limit}`
      );

      if (!response.ok) {
        throw new Error(`iTunes API error: ${response.status}`);
      }

      const data: ITunesResponse = await response.json();

      return data.results.map((artist): Artist => ({
        id: `artist-${artist.trackId}`,
        name: artist.artistName,
        imageUrl: `https://ui-avatars.com/api/?name=${encodeURIComponent(artist.artistName)}&background=random&size=300`,
        genre: 'Telugu',
        monthlyListeners: Math.floor(Math.random() * 5000000) + 100000,
      }));
    } catch (error) {
      console.error('Error fetching Telugu artists:', error);
      return [];
    }
  },

  // Get featured/popular Telugu songs (combination of API and custom)
  async getFeaturedTeluguSongs(): Promise<Song[]> {
    try {
      // Fetch from iTunes
      const apiSongs = await this.searchTeluguSongs('popular', 15);

      // Combine with our custom database
      const combined = [...apiSongs, ...TELUGU_SONGS_DATABASE];

      // Remove duplicates by title + artist
      const unique = combined.filter(
        (song, index, self) =>
          index ===
          self.findIndex(
            (s) => s.title.toLowerCase() === song.title.toLowerCase() && s.artist.toLowerCase() === song.artist.toLowerCase()
          )
      );

      // Shuffle and return
      return unique.sort(() => Math.random() - 0.5).slice(0, 12);
    } catch (error) {
      console.error('Error getting featured Telugu songs:', error);
      return TELUGU_SONGS_DATABASE;
    }
  },

  // Search all songs (both our mock and Telugu)
  async searchAllSongs(query: string): Promise<Song[]> {
    const lowerQuery = query.toLowerCase();

    // Search in custom database
    const customMatches = mockSongs.filter(
      (song) =>
        song.title.toLowerCase().includes(lowerQuery) ||
        song.artist.toLowerCase().includes(lowerQuery) ||
        song.genre.toLowerCase().includes(lowerQuery)
    );

    // Search iTunes API
    try {
      const apiResults = await this.searchTeluguSongs(query, 10);
      return [...customMatches, ...apiResults];
    } catch {
      return customMatches;
    }
  },
};

// Keep reference to original mockSongs for fallback
import { mockSongs } from '../data/mockData';

export default musicAPI;
