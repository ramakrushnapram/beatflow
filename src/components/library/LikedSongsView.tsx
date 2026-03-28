import React from 'react';
import { motion } from 'framer-motion';
import { Play, Clock, Heart, ArrowLeft } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { usePlayerStore } from '../../store/useStore';
import { useLibraryStore } from '../../store/useStore';
import { formatTime } from '../../utils/formatTime';

const LikedSongsView: React.FC = () => {
  const navigate = useNavigate();
  const { playSong, currentSong, isPlaying, togglePlay } = usePlayerStore();
  const { likedSongs } = useLibraryStore();

  const totalDuration = likedSongs.reduce((acc, song) => acc + song.duration, 0);
  const hours = Math.floor(totalDuration / 3600);
  const minutes = Math.floor((totalDuration % 3600) / 60);

  const isAnyLikedSongPlaying = currentSong && likedSongs.some(s => s.id === currentSong.id);

  const handlePlayAll = () => {
    if (likedSongs.length > 0) {
      if (isAnyLikedSongPlaying) {
        togglePlay();
      } else {
        playSong(likedSongs[0], likedSongs);
      }
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex items-end gap-6"
      >
        <button
          onClick={() => navigate('/library')}
          className="p-2 rounded-full hover:bg-bf-glass-hover text-gray-400 mb-2"
        >
          <ArrowLeft size={24} />
        </button>

        <div className="w-48 h-48 rounded-xl shadow-2xl bg-gradient-to-br from-pink-500 to-purple-600 flex items-center justify-center glow-pink">
          <Heart size={80} className="text-white" fill="white" />
        </div>

        <div className="flex-1">
          <span className="text-sm font-medium text-bf-pink-light uppercase tracking-wider">
            Playlist
          </span>
          <h1 className="text-4xl md:text-6xl font-bold text-white mt-2 mb-4">
            Liked Songs
          </h1>

          <div className="flex items-center gap-4 text-sm text-gray-400">
            <span>{likedSongs.length} songs</span>
            <span>•</span>
            <span>
              {hours > 0 ? `${hours} hr ` : ''}
              {minutes} min
            </span>
          </div>
        </div>
      </motion.div>

      {/* Actions */}
      <div className="flex items-center gap-4">
        <motion.button
          onClick={handlePlayAll}
          disabled={likedSongs.length === 0}
          className="flex items-center gap-2 px-8 py-3 bg-gradient-to-r from-bf-purple to-bf-blue rounded-full text-white font-semibold shadow-lg glow-purple disabled:opacity-50 disabled:cursor-not-allowed"
          whileHover={likedSongs.length > 0 ? { scale: 1.05 } : {}}
          whileTap={likedSongs.length > 0 ? { scale: 0.95 } : {}}
        >
          {isAnyLikedSongPlaying ? (
            <>
              <Play size={20} fill="currentColor" />
              Pause
            </>
          ) : (
            <>
              <Play size={20} fill="currentColor" />
              Play
            </>
          )}
        </motion.button>
      </div>

      {/* Song List */}
      <div className="glass rounded-xl overflow-hidden">
        <div className="grid grid-cols-[16px_1fr_1fr_80px] md:grid-cols-[16px_1fr_1fr_1fr_80px] gap-4 px-4 py-3 border-b border-bf-border text-gray-500 text-sm">
          <span>#</span>
          <span>TITLE</span>
          <span className="hidden md:block">ALBUM</span>
          <Clock size={14} />
          <span></span>
        </div>

        {likedSongs.length === 0 ? (
          <div className="py-12 text-center text-gray-400">
            <Heart size={48} className="mx-auto mb-4" />
            <p className="text-lg">Songs you like will appear here</p>
            <p className="text-sm mt-2">Start liking songs to build your collection</p>
          </div>
        ) : (
          <div>
            {likedSongs.map((song, index) => {
              const isActive = currentSong?.id === song.id;
              return (
                <motion.div
                  key={`${song.id}-${index}`}
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.05 }}
                  className={`grid grid-cols-[16px_1fr_1fr_80px] md:grid-cols-[16px_1fr_1fr_1fr_80px] gap-4 px-4 py-3 items-center group cursor-pointer hover:bg-bf-glass-hover ${
                    isActive ? 'bg-bf-purple/10 border-l-2 border-bf-purple' : ''
                  }`}
                  onClick={() => playSong(song, likedSongs)}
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
                  <Play
                    size={14}
                    className="hidden group-hover:block text-bf-purple-light"
                  />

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

                  <span className="text-gray-400 text-sm">
                    {formatTime(song.duration)}
                  </span>

                  <div className="flex items-center gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                      }}
                      className="p-1 text-bf-pink hover:text-bf-pink-light text-sm"
                      title="Unlike"
                    >
                      <Heart size={14} fill="currentColor" />
                    </button>
                  </div>
                </motion.div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
};

export default LikedSongsView;
