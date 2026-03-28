import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Play, Star, Music, Disc3, Clock3, Heart, Volume2, Loader2 } from 'lucide-react';
import { usePlayerStore } from '../../store/useStore';
import { useLibraryStore } from '../../store/useStore';
import { mockSongs, getLatestSongs, mockAlbums } from '../../data/mockData';
import type { Song } from '../../types';
import { formatTime } from '../../utils/formatTime';
import { Howl } from 'howler';

type FilterCategory = 'all' | 'latest' | '90s' | '2000s' | '2010s' | '2020s' | 'telugu' | 'english-love';

const FALLBACK_COVER = 'https://ui-avatars.com/api/?name=Music&background=6b21a8&color=fff&size=300';

const HomeView: React.FC = () => {
  const { playSong } = usePlayerStore();
  const { getRating, rateSong } = useLibraryStore();
  const [filter, setFilter] = useState<FilterCategory>('all');
  const [hoveredSong, setHoveredSong] = useState<string | null>(null);
  const [audioTestLoading, setAudioTestLoading] = useState(false);

  // Get different song collections
  const latestReleases = getLatestSongs(8);
  const teluguSongs = mockSongs.filter(s => s.genre === 'Telugu');
  const englishLoveSongs = mockSongs.filter(s => s.genre === 'Pop' || s.genre === 'R&B');

  // Get filtered songs based on selected category
  const getFilteredSongs = (): Song[] => {
    switch (filter) {
      case 'latest': return latestReleases;
      case '90s': return mockSongs.filter(s => s.releaseYear >= 1990 && s.releaseYear <= 1999);
      case '2000s': return mockSongs.filter(s => s.releaseYear >= 2000 && s.releaseYear <= 2009);
      case '2010s': return mockSongs.filter(s => s.releaseYear >= 2010 && s.releaseYear <= 2019);
      case '2020s': return mockSongs.filter(s => s.releaseYear >= 2020);
      case 'telugu': return teluguSongs;
      case 'english-love': return englishLoveSongs;
      default: return mockSongs;
    }
  };

  const filteredSongs = getFilteredSongs();

  const handlePlaySong = (song: Song) => {
    playSong(song, filteredSongs);
  };

  const handlePlayAlbum = (albumSongs: Song[]) => {
    if (albumSongs.length > 0) {
      playSong(albumSongs[0], albumSongs);
    }
  };

  // Audio test function
  const testAudio = async () => {
    setAudioTestLoading(true);
    try {
      // Test with a simple online tone
      const testSound = new Howl({
        src: ['https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3'],
        html5: true,
        volume: 0.5,
        onload: () => {
          console.log('Test sound loaded');
          testSound.play();
          setAudioTestLoading(false);
        },
        onloaderror: () => {
          console.error('Test sound failed to load');
          setAudioTestLoading(false);
        },
      });
    } catch (error) {
      console.error('Audio test error:', error);
      setAudioTestLoading(false);
    }
  };

  const currentHour = new Date().getHours();
  const greeting = currentHour < 12 ? 'Morning' : currentHour < 17 ? 'Afternoon' : 'Evening';

  // Stats
  const totalSongs = mockSongs.length;
  const totalTelugu = teluguSongs.length;
  const totalEnglish = englishLoveSongs.length;

  const filters: { key: FilterCategory; label: string; icon: React.ReactNode; count: number }[] = [
    { key: 'all', label: 'All', icon: <Music size={16} />, count: totalSongs },
    { key: 'latest', label: 'Latest', icon: <Clock3 size={16} />, count: latestReleases.length },
    { key: '90s', label: '90s', icon: <Clock3 size={16} />, count: mockSongs.filter(s => s.releaseYear >= 1990 && s.releaseYear <= 1999).length },
    { key: '2000s', label: '2000s', icon: <Clock3 size={16} />, count: mockSongs.filter(s => s.releaseYear >= 2000 && s.releaseYear <= 2009).length },
    { key: '2010s', label: '2010s', icon: <Clock3 size={16} />, count: mockSongs.filter(s => s.releaseYear >= 2010 && s.releaseYear <= 2019).length },
    { key: '2020s', label: '2020s', icon: <Clock3 size={16} />, count: mockSongs.filter(s => s.releaseYear >= 2020).length },
    { key: 'telugu', label: 'Telugu', icon: <Heart size={16} />, count: totalTelugu },
    { key: 'english-love', label: 'English Love', icon: <Heart size={16} />, count: totalEnglish },
  ];

  const SongRow: React.FC<{ song: Song; index: number }> = ({ song, index }) => {
    const rating = getRating(song.id);
    const isActive = usePlayerStore.getState().currentSong?.id === song.id;
    const isPlaying = usePlayerStore.getState().isPlaying;

    return (
      <motion.div
        initial={{ opacity: 0, x: -10 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: Math.min(index * 0.02, 0.5) }}
        className={`grid grid-cols-[16px_1fr_1fr_80px] md:grid-cols-[16px_1fr_1fr_80px_80px] gap-3 px-4 py-3 items-center group cursor-pointer hover:bg-bf-glass-hover border-b border-bf-border/20 transition-all ${
          isActive ? 'bg-gradient-to-r from-purple-900/40 to-bf-dark border-l-2 border-bf-purple' : ''
        }`}
        onClick={() => handlePlaySong(song)}
        onMouseEnter={() => setHoveredSong(song.id)}
        onMouseLeave={() => setHoveredSong(null)}
      >
        <span className="flex items-center justify-center text-gray-500">
          {isActive && isPlaying ? (
            <div className="flex items-center gap-0.5">
              {[0, 1, 2].map(i => (
                <motion.span
                  key={i}
                  className="w-1 bg-bf-purple-light rounded-full"
                  animate={{ height: [6, 12, 6] }}
                  transition={{ duration: 0.8, repeat: Infinity, delay: i * 0.15 }}
                />
              ))}
            </div>
          ) : (
            <span className="text-sm group-hover:hidden">{index + 1}</span>
          )}
          <Play size={12} className="hidden group-hover:block text-bf-purple-light ml-1" />
        </span>

        <div className="flex items-center gap-3 min-w-0">
          <motion.div
            className="relative w-10 h-10 rounded-lg overflow-hidden flex-shrink-0"
            whileHover={{ scale: 1.05 }}
          >
            <img
              src={song.coverUrl}
              alt={song.title}
              className="w-full h-full object-cover"
              onError={(e) => {
                (e.target as HTMLImageElement).src = FALLBACK_COVER;
              }}
            />
            {hoveredSong === song.id && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="absolute inset-0 bg-gradient-to-br from-purple-500/60 to-pink-500/60 flex items-center justify-center"
              >
                <Play size={16} className="text-white" fill="white" />
              </motion.div>
            )}
          </motion.div>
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

        <div className="flex items-center gap-2">
          <div className="flex items-center gap-0.5">
            {[1, 2, 3, 4, 5].map(star => (
              <motion.button
                key={star}
                onClick={(e) => {
                  e.stopPropagation();
                  rateSong(song.id, rating === star ? 0 : star);
                }}
                whileHover={{ scale: 1.2 }}
                whileTap={{ scale: 0.9 }}
              >
                <Star
                  size={12}
                  className={`${
                    star <= rating
                      ? 'text-yellow-400 fill-yellow-400'
                      : 'text-gray-600'
                  }`}
                />
              </motion.button>
            ))}
          </div>
        </div>

        <span className="text-gray-400 text-sm text-right">
          {formatTime(song.duration)}
        </span>
      </motion.div>
    );
  };

  const QuickPickCard: React.FC<{ album: typeof mockAlbums[0] }> = ({ album }) => (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      whileHover={{ scale: 1.05, y: -8 }}
      transition={{ duration: 0.2 }}
      className="glass rounded-2xl p-4 cursor-pointer group relative overflow-hidden"
      onClick={() => handlePlayAlbum(album.songs)}
    >
      <div className="absolute inset-0 bg-gradient-to-br from-purple-600/20 to-pink-600/20 opacity-0 group-hover:opacity-100 transition-opacity" />
      <div className="relative mb-4">
        <img
          src={album.coverUrl}
          alt={album.title}
          className="w-full aspect-square object-cover rounded-xl shadow-lg"
        />
        <motion.div
          className="absolute inset-0 bg-black/50 rounded-xl flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity"
          initial={false}
        >
          <motion.div
            className="w-14 h-14 rounded-full bg-gradient-to-r from-bf-purple to-bf-pink flex items-center justify-center shadow-2xl glow-purple"
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
          >
            <Play size={28} className="text-white ml-1" fill="white" />
          </motion.div>
        </motion.div>
      </div>
      <h3 className="text-white font-semibold truncate mb-1 relative z-10">{album.title}</h3>
      <p className="text-gray-400 text-sm truncate relative z-10">{album.artist}</p>
      <p className="text-xs text-gray-500 mt-1 relative z-10">{album.songs.length} songs</p>
    </motion.div>
  );

  return (
    <div className="space-y-8">
      {/* Welcome Header */}
      <motion.div
        initial={{ opacity: 0, y: -30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="flex items-center justify-between"
      >
        <div>
          <h1 className="text-4xl md:text-6xl font-bold text-white mb-2">
            Good {greeting} 👋
          </h1>
          <p className="text-gray-400 text-lg">
            {totalSongs}+ songs across multiple genres
          </p>
        </div>
        <motion.div
          className="hidden md:block"
          animate={{ rotate: 360 }}
          transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
        >
          <Disc3 size={48} className="text-bf-purple-light opacity-60" />
        </motion.div>
      </motion.div>

      {/* Stats Cards */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {[
          { label: 'Total Songs', value: totalSongs, color: 'from-purple-600 to-purple-800' },
          { label: 'Telugu Hits', value: totalTelugu, color: 'from-pink-600 to-pink-800' },
          { label: 'English Love', value: totalEnglish, color: 'from-blue-600 to-blue-800' },
          { label: 'Playlists', value: '3+', color: 'from-green-600 to-green-800' },
        ].map((stat, idx) => (
          <motion.div
            key={stat.label}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: idx * 0.1 }}
            className={`glass rounded-xl p-4 bg-gradient-to-br ${stat.color}/20 border border-white/10`}
          >
            <p className="text-2xl font-bold text-white">{stat.value}</p>
            <p className="text-gray-400 text-sm">{stat.label}</p>
          </motion.div>
        ))}
      </div>

      {/* Audio Test Button (for debugging) */}
      <motion.button
        onClick={testAudio}
        disabled={audioTestLoading}
        className="fixed bottom-24 right-8 p-3 glass rounded-full hover:bg-bf-glass-hover text-bf-purple-light shadow-lg z-50"
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.95 }}
        title="Test Audio Playback"
      >
        {audioTestLoading ? (
          <Loader2 size={20} className="animate-spin" />
        ) : (
          <Volume2 size={20} />
        )}
      </motion.button>

      {/* Quick Pick Albums */}
      <section>
        <h2 className="text-2xl font-bold text-white mb-4 flex items-center gap-2">
          <span className="w-1 h-6 bg-gradient-to-b from-bf-purple to-bf-pink rounded-full" />
          Quick Pick Albums
        </h2>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {mockAlbums.slice(0, 4).map((album, idx) => (
            <motion.div
              key={album.id}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: idx * 0.1 }}
            >
              <QuickPickCard album={album} />
            </motion.div>
          ))}
        </div>
      </section>

      {/* Filter Pills */}
      <section>
        <div className="flex flex-wrap gap-2 mb-6">
          {filters.map(({ key, label, icon, count }) => (
            <motion.button
              key={key}
              onClick={() => setFilter(key)}
              className={`flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium transition-all ${
                filter === key
                  ? 'bg-gradient-to-r from-bf-purple to-bf-pink text-white shadow-lg glow-purple scale-105'
                  : 'glass text-gray-400 hover:text-white hover:bg-bf-glass-hover'
              }`}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              {icon}
              <span>{label}</span>
              <span className={`text-xs px-1.5 py-0.5 rounded-full ${
                filter === key ? 'bg-white/20' : 'bg-white/5'
              }`}>
                {count}
              </span>
            </motion.button>
          ))}
        </div>
      </section>

      {/* Filtered Songs */}
      <section>
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-2xl font-bold text-white flex items-center gap-2">
            <motion.span
              key={filter}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              className="text-gradient"
            >
              {filters.find(f => f.key === filter)?.label || 'All Songs'}
            </motion.span>
            <span className="text-gray-500 text-base font-normal">
              ({filteredSongs.length})
            </span>
          </h2>
        </div>

        <div className="glass rounded-xl overflow-hidden max-h-[50vh]">
          <div className="grid grid-cols-[16px_1fr_1fr_80px_80px] md:grid-cols-[16px_1fr_1fr_80px_80px] gap-3 px-4 py-3 border-b border-bf-border text-gray-500 text-sm bg-bf-dark/50 backdrop-blur-sm sticky top-0">
            <span>#</span>
            <span>TITLE</span>
            <span className="hidden md:block">ALBUM</span>
            <span className="text-center">
              <Star size={12} className="inline" />
            </span>
            <span className="text-right">TIME</span>
          </div>

          <AnimatePresence mode="wait">
            {filteredSongs.length === 0 ? (
              <motion.div
                key="empty"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="py-20 text-center text-gray-400"
              >
                <Music size={48} className="mx-auto mb-4 opacity-50" />
                <p>No songs in this category</p>
              </motion.div>
            ) : (
              <motion.div
                key={filter}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
              >
                {filteredSongs.map((song, index) => (
                  <SongRow key={song.id} song={song} index={index} />
                ))}
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </section>
    </div>
  );
};

export default HomeView;
