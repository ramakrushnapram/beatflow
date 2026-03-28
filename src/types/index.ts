export interface Song {
  id: string;
  title: string;
  artist: string;
  album: string;
  duration: number; // in seconds
  coverUrl: string;
  audioUrl: string;
  genre: string;
  releaseYear: number;
}

export interface Album {
  id: string;
  title: string;
  artist: string;
  coverUrl: string;
  releaseYear: number;
  songs: Song[];
}

export interface Artist {
  id: string;
  name: string;
  imageUrl: string;
  genre: string;
  monthlyListeners: number;
}

export interface Playlist {
  id: string;
  name: string;
  description: string;
  coverUrl: string;
  songs: Song[];
  createdAt: Date;
  updatedAt: Date;
}

export interface PlayerState {
  currentSong: Song | null;
  isPlaying: boolean;
  volume: number;
  progress: number;
  duration: number;
  shuffle: boolean;
  repeat: 'none' | 'one' | 'all';
  queue: Song[];
  queueIndex: number;
}

export interface LibraryState {
  likedSongs: Song[];
  recentlyPlayed: Song[];
  playlists: Playlist[];
}

export type ViewType = 'home' | 'search' | 'library' | 'playlist' | 'album' | 'artist';
