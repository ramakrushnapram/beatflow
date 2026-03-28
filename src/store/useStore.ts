import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { Song, Playlist } from '../types';
import { mockPlaylists } from '../data/mockData';

interface PlayerStore {
  // Player state
  currentSong: Song | null;
  isPlaying: boolean;
  volume: number;
  progress: number;
  duration: number;
  shuffle: boolean;
  repeat: 'none' | 'one' | 'all';
  queue: Song[];
  originalQueue: Song[];
  queueIndex: number;

  // Player actions
  setCurrentSong: (song: Song | null) => void;
  togglePlay: () => void;
  setIsPlaying: (playing: boolean) => void;
  setVolume: (volume: number) => void;
  setProgress: (progress: number) => void;
  setDuration: (duration: number) => void;
  toggleShuffle: () => void;
  cycleRepeat: () => void;
  playSong: (song: Song, queue?: Song[]) => void;
  playNext: () => void;
  playPrevious: () => void;
  addToQueue: (song: Song) => void;
  removeFromQueue: (index: number) => void;
  clearQueue: () => void;
}

interface LibraryStore {
  likedSongs: Song[];
  recentlyPlayed: Song[];
  playlists: Playlist[];
  ratings: Record<string, number>; // songId -> rating (1-5)

  // Library actions
  toggleLike: (song: Song) => void;
  isLiked: (songId: string) => boolean;
  addToRecentlyPlayed: (song: Song) => void;
  createPlaylist: (name: string, description?: string) => Playlist;
  deletePlaylist: (playlistId: string) => void;
  addSongToPlaylist: (playlistId: string, song: Song) => void;
  removeSongFromPlaylist: (playlistId: string, songId: string) => void;
  updatePlaylist: (playlistId: string, updates: Partial<Playlist>) => void;
  rateSong: (songId: string, rating: number) => void;
  getRating: (songId: string) => number;
}

interface UIStore {
  currentView: string;
  sidebarCollapsed: boolean;
  searchQuery: string;
  setCurrentView: (view: string) => void;
  toggleSidebar: () => void;
  setSearchQuery: (query: string) => void;
}

export const usePlayerStore = create<PlayerStore>()((set, get) => ({
  currentSong: null,
  isPlaying: false,
  volume: 0.7,
  progress: 0,
  duration: 0,
  shuffle: false,
  repeat: 'none',
  queue: [],
  originalQueue: [],
  queueIndex: -1,

  setCurrentSong: (song) => set({ currentSong: song }),

  togglePlay: () => set((state) => ({ isPlaying: !state.isPlaying })),

  setIsPlaying: (playing) => set({ isPlaying: playing }),

  setVolume: (volume) => set({ volume: Math.max(0, Math.min(1, volume)) }),

  setProgress: (progress) => set({ progress }),

  setDuration: (duration) => set({ duration }),

  toggleShuffle: () => set((state) => ({
    shuffle: !state.shuffle,
    queue: state.shuffle ? [...state.originalQueue] : shuffleArray([...state.originalQueue]),
    originalQueue: state.shuffle ? shuffleArray([...state.queue]) : [...state.queue],
  })),

  cycleRepeat: () => set((state) => {
    const modes: ('none' | 'one' | 'all')[] = ['none', 'all', 'one'];
    const currentIndex = modes.indexOf(state.repeat);
    return { repeat: modes[(currentIndex + 1) % modes.length] };
  }),

  playSong: (song, queue) => {
    const state = get();
    const newQueue = queue || [song];
    const index = newQueue.findIndex(s => s.id === song.id);

    set({
      currentSong: song,
      isPlaying: true,
      queue: state.shuffle ? shuffleArray([...newQueue]) : newQueue,
      originalQueue: newQueue,
      queueIndex: index >= 0 ? index : 0,
      progress: 0,
    });
  },

  playNext: () => {
    const { queue, queueIndex, repeat } = get();
    if (queue.length === 0) return;

    let nextIndex = queueIndex + 1;

    if (nextIndex >= queue.length) {
      if (repeat === 'all') {
        nextIndex = 0;
      } else {
        set({ isPlaying: false });
        return;
      }
    }

    set({
      currentSong: queue[nextIndex],
      queueIndex: nextIndex,
      progress: 0,
      isPlaying: true,
    });
  },

  playPrevious: () => {
    const { queue, queueIndex, progress } = get();
    if (queue.length === 0) return;

    // If more than 3 seconds into the song, restart it
    if (progress > 3) {
      set({ progress: 0 });
      return;
    }

    let prevIndex = queueIndex - 1;
    if (prevIndex < 0) {
      prevIndex = 0;
    }

    set({
      currentSong: queue[prevIndex],
      queueIndex: prevIndex,
      progress: 0,
      isPlaying: true,
    });
  },

  addToQueue: (song) => set((state) => ({
    queue: [...state.queue, song],
    originalQueue: [...state.originalQueue, song],
  })),

  removeFromQueue: (index) => set((state) => {
    const newQueue = [...state.queue];
    const newOriginalQueue = [...state.originalQueue];
    newQueue.splice(index, 1);
    newOriginalQueue.splice(index, 1);

    let newIndex = state.queueIndex;
    if (index < state.queueIndex) {
      newIndex--;
    } else if (index === state.queueIndex) {
      newIndex = Math.min(newIndex, newQueue.length - 1);
      if (newQueue.length > 0) {
        set({ currentSong: newQueue[newIndex] });
      } else {
        set({ currentSong: null, isPlaying: false });
      }
    }

    return { queue: newQueue, originalQueue: newOriginalQueue, queueIndex: newIndex };
  }),

  clearQueue: () => set({
    queue: [],
    originalQueue: [],
    queueIndex: -1,
  }),
}));

export const useLibraryStore = create<LibraryStore>()(
  persist(
    (set, get) => ({
      likedSongs: [],
      recentlyPlayed: [],
      playlists: mockPlaylists,
      ratings: {},

      toggleLike: (song) => set((state) => {
        const isLiked = state.likedSongs.some(s => s.id === song.id);
        if (isLiked) {
          return { likedSongs: state.likedSongs.filter(s => s.id !== song.id) };
        } else {
          return { likedSongs: [...state.likedSongs, song] };
        }
      }),

      isLiked: (songId) => get().likedSongs.some(s => s.id === songId),

      addToRecentlyPlayed: (song) => set((state) => {
        const filtered = state.recentlyPlayed.filter(s => s.id !== song.id);
        const updated = [song, ...filtered].slice(0, 20); // Keep last 20
        return { recentlyPlayed: updated };
      }),

      createPlaylist: (name, description = '') => {
        const newPlaylist: Playlist = {
          id: `playlist-${Date.now()}`,
          name,
          description,
          coverUrl: 'https://picsum.photos/seed/playlist/300/300',
          songs: [],
          createdAt: new Date(),
          updatedAt: new Date(),
        };
        set((state) => ({ playlists: [...state.playlists, newPlaylist] }));
        return newPlaylist;
      },

      deletePlaylist: (playlistId) => set((state) => ({
        playlists: state.playlists.filter(p => p.id !== playlistId),
      })),

      addSongToPlaylist: (playlistId, song) => set((state) => ({
        playlists: state.playlists.map(playlist => {
          if (playlist.id === playlistId && !playlist.songs.some(s => s.id === song.id)) {
            return {
              ...playlist,
              songs: [...playlist.songs, song],
              updatedAt: new Date(),
            };
          }
          return playlist;
        }),
      })),

      removeSongFromPlaylist: (playlistId, songId) => set((state) => ({
        playlists: state.playlists.map(playlist => {
          if (playlist.id === playlistId) {
            return {
              ...playlist,
              songs: playlist.songs.filter(s => s.id !== songId),
              updatedAt: new Date(),
            };
          }
          return playlist;
        }),
      })),

      updatePlaylist: (playlistId, updates) => set((state) => ({
        playlists: state.playlists.map(playlist =>
          playlist.id === playlistId
            ? { ...playlist, ...updates, updatedAt: new Date() }
            : playlist
        ),
      })),

      rateSong: (songId, rating) => set((state) => {
        // Rating should be between 1 and 5
        const clampedRating = Math.max(1, Math.min(5, rating));
        return {
          ratings: { ...state.ratings, [songId]: clampedRating },
        };
      }),

      getRating: (songId) => get().ratings[songId] || 0,
    }),
    {
      name: 'beatflow-library',
      partialize: (state) => ({
        likedSongs: state.likedSongs,
        playlists: state.playlists,
        ratings: state.ratings,
      }),
    }
  )
);

export const useUIStore = create<UIStore>((set) => ({
  currentView: 'home',
  sidebarCollapsed: false,
  searchQuery: '',

  setCurrentView: (view) => set({ currentView: view }),
  toggleSidebar: () => set((state) => ({ sidebarCollapsed: !state.sidebarCollapsed })),
  setSearchQuery: (query) => set({ searchQuery: query }),
}));

// Helper function
function shuffleArray<T>(array: T[]): T[] {
  const shuffled = [...array];
  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
  }
  return shuffled;
}
