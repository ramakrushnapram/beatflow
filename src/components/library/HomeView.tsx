import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Play, Clock, Star } from 'lucide-react';
import { usePlayerStore } from '../../store/useStore';
import { useLibraryStore } from '../../store/useStore';
import { mockSongs, getFeaturedSongs, getTrendingSongs, getLatestSongs, mockAlbums } from '../../data/mockData';
import type { Song } from '../../types';
import { formatTime } from '../../utils/formatTime';

type DecadeFilter = 'all' | '90s' | '2000s' | '2010s' | '2020s' | 'telugu' | 'english-love' | 'latest';

const HomeView: React.FC = () => {
  const { playSong } = usePlayerStore();
  const { getRating, rateSong } = useLibraryStore();
  const featuredSongs = getFeaturedSongs();
  const trendingSongs = getTrendingSongs();
  const latestSongs = getLatestSongs(6);
  const quickPickAlbums = mockAlbums.slice(0, 4);

  const [decadeFilter, setDecadeFilter] = useState<DecadeFilter>('all');

  const getFilteredSongs = (): Song[] => {
    const songs = [...mockSongs];
    switch (decadeFilter) {
      case '90s':
        return songs.filter(s => s.releaseYear >= 1990 && s.releaseYear <= 1999);
      case '2000s':
        return songs.filter(s => s.releaseYear >= 2000 && s.releaseYear <= 2009);
      case '2010s':
        return songs.filter(s => s.releaseYear >= 2010 && s.releaseYear <= 2019);
      case '2020s':
        return songs.filter(s => s.releaseYear >= 2020);
      case 'telugu':
        return songs.filter(s => s.genre === 'Telugu');
      case 'english-love':
        return songs.filter(s => s.genre === 'Pop' || s.genre === 'R&B');
      case 'latest':
        return latestSongs;
      default:
        return songs;
    }
  };

  const filteredSongs = getFilteredSongs();

  const handlePlaySong = (song: Song) => {
    playSong(song, featuredSongs);
  };

  const handlePlayAlbum = (albumSongs: Song[]) => {
    if (albumSongs.length > 0) {
      playSong(albumSongs[0], albumSongs);
    }
  };

  const SongRow: React.FC<{ song: Song; index: number }> = ({
    song,
    index,
  }) => {
    const rating = getRating(song.id);
    const stars = [1, 2, 3, 4, 5];

    const handleRatingClick = (e: React.MouseEvent, star: number) => {
      e.stopPropagation();
      if (rating === star) {
        rateSong(song.id, 0); // Toggle off if same star clicked
      } else {
        rateSong(song.id, star);
      }
    };

    return (
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: index * 0.05 }}
        className="group flex items-center gap-4 px-4 py-3 rounded-lg hover:bg-bf-glass-hover transition-all cursor-pointer"
        onClick={() => handlePlaySong(song)}
        whileHover={{ scale: 1.01 }}
      >
        <span className="w-8 text-center text-gray-500 group-hover:hidden">
          {index + 1}
        </span>
        <Play size={16} className="w-8 hidden group-hover:block text-bf-purple-light" />

        <img
          src={song.coverUrl}
          alt={song.title}
          className="w-10 h-10 rounded object-cover"
        />

        <div className="flex-1 min-w-0">
          <h4 className="text-white font-medium truncate">{song.title}</h4>
          <p className="text-gray-400 text-sm truncate">{song.artist}</p>
        </div>

        <span className="text-gray-500 text-sm hidden md:block">{song.album}</span>

        <div className="flex items-center gap-4">
          <div className="flex items-center gap-1" onClick={e => e.stopPropagation()}>
            {stars.map(star => (
              <button
                key={star}
                onClick={(e) => handleRatingClick(e, star)}
                className="focus:outline-none"
              >
                <Star
                  size={14}
                  className={`${
                    star <= rating
                      ? 'text-yellow-400 fill-yellow-400'
                      : 'text-gray-600'
                  } hover:text-yellow-300 transition-colors`}
                />
              </button>
            ))}
          </div>
          <span className="text-gray-400 text-sm w-12 text-right">
            {formatTime(song.duration)}
          </span>
        </div>
      </motion.div>
    );
  };

  const QuickPickCard: React.FC<{ album: typeof mockAlbums[0] }> = ({ album }) => (
    <motion.div
      className="glass rounded-xl p-4 cursor-pointer group"
      whileHover={{ scale: 1.03, y: -4 }}
      transition={{ duration: 0.2 }}
      onClick={() => handlePlayAlbum(album.songs)}
    >
      <div className="relative mb-4">
        <img
          src={album.coverUrl}
          alt={album.title}
          className="w-full aspect-square object-cover rounded-lg shadow-lg"
        />
        <motion.div
          className="absolute inset-0 bg-black/40 rounded-lg flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity"
          initial={false}
        >
          <motion.div
            className="w-12 h-12 rounded-full bg-gradient-to-r from-bf-purple to-bf-blue flex items-center justify-center shadow-lg"
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
          >
            <Play size={24} className="text-white ml-1" />
          </motion.div>
        </motion.div>
      </div>
      <h3 className="text-white font-semibold truncate">{album.title}</h3>
      <p className="text-gray-400 text-sm truncate">{album.artist}</p>
    </motion.div>
  );

  return (
    <div className="space-y-10">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <h1 className="text-4xl md:text-5xl font-bold text-white mb-2">
          Good{' '}
          {new Date().getHours() < 12
            ? 'Morning'
            : new Date().getHours() < 18
            ? 'Afternoon'
            : 'Evening'}
        </h1>
        <p className="text-gray-400 text-lg">Ready to dive into your music?</p>
      </motion.div>

      {/* Quick Pick Albums */}
      <section>
        <h2 className="text-2xl font-bold text-white mb-4">Quick Picks</h2>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {quickPickAlbums.map((album, idx) => (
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

      {/* Featured Songs */}
      <section>
        <h2 className="text-2xl font-bold text-white mb-4">Featured Tracks</h2>
        <div className="glass rounded-xl p-2">
          {featuredSongs.slice(0, 5).map((song, idx) => (
            <SongRow key={song.id} song={song} index={idx} />
          ))}
        </div>
      </section>

      {/* Trending Now */}
      <section>
        <h2 className="text-2xl font-bold text-white mb-4">Trending Now</h2>
        <div className="glass rounded-xl p-2">
          {trendingSongs.slice(0, 5).map((song, idx) => (
            <SongRow key={song.id} song={song} index={idx} />
          ))}
        </div>
      </section>

      {/* All Songs */}
      <section>
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-2xl font-bold text-white">All Songs</h2>
          <div className="flex flex-wrap gap-2">
            {(['all', 'latest', '90s', '2000s', '2010s', '2020s', 'telugu', 'english-love'] as DecadeFilter[]).map((filter) => (
              <button
                key={filter}
                onClick={() => setDecadeFilter(filter)}
                className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                  decadeFilter === filter
                    ? 'bg-gradient-to-r from-bf-purple/30 to-bf-blue/30 text-white'
                    : 'glass text-gray-400 hover:text-white'
                }`}
              >
                {filter === 'all' ? 'All' : filter.charAt(0).toUpperCase() + filter.slice(1).replace('-', ' ')}
              </button>
            ))}
          </div>
        </div>
        <div className="glass rounded-xl p-2">
          <div className="flex items-center gap-4 px-4 py-2 border-b border-bf-border mb-2">
            <span className="w-8 text-center text-gray-500 text-xs">#</span>
            <span className="flex-1 text-gray-500 text-xs font-medium">TITLE</span>
            <span className="text-gray-500 text-xs hidden md:block w-32">ALBUM</span>
            <div className="w-20 text-center">
              <Star size={12} className="inline text-yellow-400" />
            </div>
            <Clock size={14} className="text-gray-500" />
          </div>
          {filteredSongs.map((song, idx) => (
            <SongRow key={song.id} song={song} index={idx} />
          ))}
        </div>
      </section>
    </div>
  );
};

export default HomeView;
