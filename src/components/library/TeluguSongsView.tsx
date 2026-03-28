import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Play, Search, Music, Loader2, AlertCircle, Disc3 } from 'lucide-react';
import { usePlayerStore } from '../../store/useStore';
import { musicAPI } from '../../services/musicAPI';
import type { Song } from '../../types';
import { formatTime } from '../../utils/formatTime';

// Fallback image for album covers
const FALLBACK_COVER = 'https://ui-avatars.com/api/?name=Telugu&background=6b21a8&color=fff&size=300';

const TeluguSongsView: React.FC = () => {
  const [songs, setSongs] = useState<Song[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const { playSong, currentSong, isPlaying } = usePlayerStore();

  useEffect(() => {
    const loadTeluguSongs = async () => {
      setLoading(true);
      setError(null);
      try {
        const teluguSongs = await musicAPI.getFeaturedTeluguSongs();
        if (teluguSongs.length === 0) {
          setError('No Telugu songs available. Please try again later.');
        }
        setSongs(teluguSongs);
      } catch (err) {
        console.error('Error loading Telugu songs:', err);
        setError('Failed to load Telugu songs. Check your internet connection.');
      } finally {
        setLoading(false);
      }
    };

    loadTeluguSongs();
  }, []);

  const handleSearch = async (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    if (!searchQuery.trim()) {
      setLoading(true);
      try {
        const teluguSongs = await musicAPI.getFeaturedTeluguSongs();
        setSongs(teluguSongs);
      } catch (err) {
        console.error('Error loading songs:', err);
        setError('Failed to load songs');
      } finally {
        setLoading(false);
      }
      return;
    }

    setLoading(true);
    setError(null);
    try {
      const results = await musicAPI.searchTeluguSongs(searchQuery, 20);
      setSongs(results);
    } catch (err) {
      console.error('Search error:', err);
      setError('Search failed. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  // Retry function
  const handleRetry = () => {
    if (searchQuery.trim()) {
      handleSearch();
    } else {
      handleSearch();
    }
  };

  const handlePlaySong = (song: Song) => {
    playSong(song, songs);
  };

  const displayedSongs = songs;

  return (
    <div className="space-y-6">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="space-y-4"
      >
        <div className="flex items-center gap-4">
          <motion.div
            className="w-16 h-16 rounded-xl bg-gradient-to-br from-purple-600 to-pink-600 flex items-center justify-center glow-purple"
            animate={{ rotate: 360 }}
            transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
          >
            <Disc3 size={32} className="text-white" />
          </motion.div>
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
      <AnimatePresence mode="wait">
        {loading && (
          <motion.div
            key="loading"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="flex flex-col items-center justify-center py-32"
          >
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 2, repeat: Infinity, ease: 'linear' }}
            >
              <Loader2 size={64} className="text-bf-purple" />
            </motion.div>
            <span className="mt-4 text-gray-400 text-lg animate-pulse">
              Loading Telugu songs...
            </span>
          </motion.div>
        )}

        {!loading && error && (
          <motion.div
            key="error"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            className="text-center py-20 glass rounded-xl max-w-2xl mx-auto"
          >
            <AlertCircle size={64} className="mx-auto text-red-400 mb-4" />
            <p className="text-gray-400 text-lg mb-4">{error}</p>
            <motion.button
              onClick={handleRetry}
              className="px-6 py-2 bg-gradient-to-r from-bf-purple to-bf-blue rounded-lg text-white font-medium"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              Retry
            </motion.button>
          </motion.div>
        )}

        {!loading && !error && displayedSongs.length === 0 && (
          <motion.div
            key="empty"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="text-center py-20 glass rounded-xl"
          >
            <Music size={64} className="mx-auto text-gray-600 mb-4" />
            <p className="text-gray-400 text-lg">
              {searchQuery ? `No Telugu songs found for "${searchQuery}"` : 'No Telugu songs available'}
            </p>
            <p className="text-sm text-gray-500 mt-2">
              Try a different search term
            </p>
          </motion.div>
        )}

        {!loading && !error && displayedSongs.length > 0 && (
          <motion.div
            key="songs"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="glass rounded-xl overflow-hidden max-h-[60vh] overflow-y-auto custom-scrollbar"
          >
            <div className="grid grid-cols-[16px_1fr_1fr_80px] md:grid-cols-[16px_1fr_1fr_1fr_80px] gap-4 px-4 py-3 border-b border-bf-border text-gray-500 text-sm sticky top-0 bg-bf-dark/95 backdrop-blur-sm z-10">
              <span>#</span>
              <span>TITLE</span>
              <span className="hidden md:block">ALBUM</span>
              <span className="text-right">TIME</span>
              <span className="text-xs text-center">TELUGU</span>
            </div>

            {displayedSongs.map((song, index) => {
              const isActive = currentSong?.id === song.id;
              return (
                <motion.div
                  key={song.id}
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.02 }}
                  className={`grid grid-cols-[16px_1fr_1fr_80px] md:grid-cols-[16px_1fr_1fr_1fr_80px] gap-4 px-4 py-3 items-center group cursor-pointer hover:bg-bf-glass-hover border-b border-bf-border/30 ${
                    isActive ? 'bg-gradient-to-r from-purple-900/30 to-bf-dark border-l-2 border-bf-purple' : ''
                  }`}
                  onClick={() => handlePlaySong(song)}
                  whileHover={{ backgroundColor: 'rgba(255,255,255,0.03)' }}
                >
                  <span className="flex items-center justify-center text-gray-500 group-hover:hidden">
                    {isActive && isPlaying ? (
                      <div className="flex items-center gap-0.5">
                        <motion.span
                          className="w-1 bg-bf-purple-light rounded"
                          animate={{ height: [8, 12, 8] }}
                          transition={{ duration: 0.8, repeat: Infinity }}
                        />
                        <motion.span
                          className="w-1 bg-bf-purple-light rounded"
                          animate={{ height: [12, 16, 12] }}
                          transition={{ duration: 0.8, repeat: Infinity, delay: 0.2 }}
                        />
                        <motion.span
                          className="w-1 bg-bf-purple-light rounded"
                          animate={{ height: [6, 10, 6] }}
                          transition={{ duration: 0.8, repeat: Infinity, delay: 0.4 }}
                        />
                      </div>
                    ) : (
                      <span className="text-sm">{index + 1}</span>
                    )}
                  </span>
                  <Play size={14} className="hidden group-hover:block text-bf-purple-light ml-2" />

                  <div className="flex items-center gap-3 min-w-0">
                    <div className="relative w-10 h-10 rounded-lg overflow-hidden flex-shrink-0">
                      <motion.img
                        src={song.coverUrl}
                        alt={song.title}
                        className="w-full h-full object-cover"
                        onError={(e) => {
                          (e.target as HTMLImageElement).src = FALLBACK_COVER;
                        }}
                        whileHover={{ scale: 1.1 }}
                        transition={{ duration: 0.2 }}
                      />
                      {isActive && isPlaying && (
                        <div className="absolute inset-0 bg-gradient-to-tr from-purple-500/30 to-pink-500/30" />
                      )}
                    </div>
                    <div className="min-w-0 flex-1">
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

                  <span className="hidden md:block text-gray-400 truncate text-sm">
                    {song.album}
                  </span>

                  <span className="text-gray-400 text-sm text-right">
                    {formatTime(song.duration)}
                  </span>

                  <span className="text-xs px-2 py-1 rounded text-bf-purple-light border border-bf-purple/30 whitespace-nowrap">
                    Telugu
                  </span>
                </motion.div>
              );
            })}
          </motion.div>
        )}
      </AnimatePresence>

      {/* Info */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.5 }}
        className="glass rounded-xl p-4 bg-gradient-to-r from-purple-900/30 to-pink-900/30 border border-purple-500/20"
      >
        <p className="text-sm text-gray-300">
          <strong className="text-bf-purple-light">💡 Tip:</strong> Telugu songs are fetched from iTunes Search API.
          Click any song to start playing. Some tracks may be 30-second previews. For full songs, consider supporting the artists.
        </p>
      </motion.div>
    </div>
  );
};

export default TeluguSongsView;
