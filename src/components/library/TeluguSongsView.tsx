import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Play, Search, Music, Loader2 } from 'lucide-react';
import { usePlayerStore } from '../../store/useStore';
import { musicAPI } from '../../services/musicAPI';
import type { Song } from '../../types';
import { formatTime } from '../../utils/formatTime';

const TeluguSongsView: React.FC = () => {
  const [songs, setSongs] = useState<Song[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const { playSong, currentSong, isPlaying } = usePlayerStore();

  useEffect(() => {
    const loadTeluguSongs = async () => {
      setLoading(true);
      try {
        const teluguSongs = await musicAPI.getFeaturedTeluguSongs();
        setSongs(teluguSongs);
      } catch (error) {
        console.error('Error loading Telugu songs:', error);
      } finally {
        setLoading(false);
      }
    };

    loadTeluguSongs();
  }, []);

  const handleSearch = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!searchQuery.trim()) {
      const teluguSongs = await musicAPI.getFeaturedTeluguSongs();
      setSongs(teluguSongs);
      return;
    }

    setLoading(true);
    try {
      const results = await musicAPI.searchTeluguSongs(searchQuery, 20);
      setSongs(results);
    } catch (error) {
      console.error('Search error:', error);
    } finally {
      setLoading(false);
    }
  };

  const handlePlaySong = (song: Song) => {
    playSong(song, songs);
  };

  const displayedSongs = searchQuery.trim() ? songs : songs;

  return (
    <div className="space-y-6">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="space-y-4"
      >
        <div className="flex items-center gap-4">
          <div className="w-16 h-16 rounded-xl bg-gradient-to-br from-purple-600 to-pink-600 flex items-center justify-center glow-purple">
            <Music size={32} className="text-white" />
          </div>
          <div>
            <h1 className="text-4xl font-bold text-white">Telugu Songs</h1>
            <p className="text-gray-400">Popular Telugu music from iTunes</p>
          </div>
        </div>

        {/* Search Bar */}
        <form onSubmit={handleSearch} className="relative max-w-xl">
          <Search
            size={20}
            className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
          />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search Telugu songs, artists..."
            className="w-full pl-12 pr-4 py-3 bg-bf-glass border border-bf-border rounded-xl text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-bf-purple/50 focus:border-bf-purple transition-all"
          />
        </form>
      </motion.div>

      {/* Songs List */}
      {loading ? (
        <div className="flex items-center justify-center py-20">
          <Loader2 size={48} className="text-bf-purple animate-spin" />
          <span className="ml-3 text-gray-400">Loading Telugu songs...</span>
        </div>
      ) : displayedSongs.length === 0 ? (
        <div className="text-center py-20 glass rounded-xl">
          <Music size={64} className="mx-auto text-gray-600 mb-4" />
          <p className="text-gray-400 text-lg">
            {searchQuery ? `No Telugu songs found for "${searchQuery}"` : 'No Telugu songs available'}
          </p>
          <p className="text-sm text-gray-500 mt-2">
            Try a different search term
          </p>
        </div>
      ) : (
        <div className="glass rounded-xl overflow-hidden">
          <div className="grid grid-cols-[16px_1fr_1fr_80px] md:grid-cols-[16px_1fr_1fr_1fr_80px] gap-4 px-4 py-3 border-b border-bf-border text-gray-500 text-sm">
            <span>#</span>
            <span>TITLE</span>
            <span className="hidden md:block">ALBUM</span>
            <span className="text-right">TIME</span>
            <span></span>
          </div>

          {displayedSongs.map((song, index) => {
            const isActive = currentSong?.id === song.id;
            return (
              <motion.div
                key={song.id}
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.03 }}
                className={`grid grid-cols-[16px_1fr_1fr_80px] md:grid-cols-[16px_1fr_1fr_1fr_80px] gap-4 px-4 py-3 items-center group cursor-pointer hover:bg-bf-glass-hover ${
                  isActive ? 'bg-bf-purple/10 border-l-2 border-bf-purple' : ''
                }`}
                onClick={() => handlePlaySong(song)}
              >
                <span className="flex items-center justify-center text-gray-500 group-hover:hidden">
                  {isActive && isPlaying ? (
                    <div className="flex items-center gap-0.5">
                      <span className="w-1 h-3 bg-bf-purple-light rounded animate-pulse" />
                      <span className="w-1 h-4 bg-bf-purple-light rounded animate-pulse" />
                      <span className="w-1 h-2 bg-bf-purple-light rounded animate-pulse" />
                    </div>
                  ) : (
                    index + 1
                  )}
                </span>
                <Play size={14} className="hidden group-hover:block text-bf-purple-light" />

                <div className="flex items-center gap-3 min-w-0">
                  <img
                    src={song.coverUrl}
                    alt={song.title}
                    className="w-10 h-10 rounded object-cover"
                  />
                  <div className="min-w-0">
                    <h4
                      className={`font-medium truncate ${
                        isActive ? 'text-bf-purple-light' : 'text-white'
                      }`}
                    >
                      {song.title}
                    </h4>
                    <p className="text-gray-400 text-sm truncate">{song.artist}</p>
                  </div>
                </div>

                <span className="hidden md:block text-gray-400 truncate">
                  {song.album}
                </span>

                <span className="text-gray-400 text-sm text-right">
                  {formatTime(song.duration)}
                </span>

                <span className="text-xs text-bf-blue-light bg-bf-blue/20 px-2 py-1 rounded">
                  Telugu
                </span>
              </motion.div>
            );
          })}
        </div>
      )}

      {/* Info */}
      <div className="glass rounded-xl p-4 bg-gradient-to-r from-purple-900/30 to-pink-900/30 border border-purple-500/20">
        <p className="text-sm text-gray-300">
          <strong className="text-bf-purple-light">Note:</strong> Telugu songs are fetched from iTunes Search API.
          Some songs may have 30-second previews. For full-length songs, please support the artists by purchasing
          the music.
        </p>
      </div>
    </div>
  );
};

export default TeluguSongsView;
