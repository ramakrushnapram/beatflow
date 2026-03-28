import React from 'react';
import { motion } from 'framer-motion';
import { Play, Clock, ArrowLeft, Shuffle } from 'lucide-react';
import { useNavigate, useParams } from 'react-router-dom';
import { usePlayerStore } from '../../store/useStore';
import { useLibraryStore } from '../../store/useStore';
import { getPlaylistById } from '../../data/mockData';
import { formatTime } from '../../utils/formatTime';

interface PlaylistViewProps {
  playlistId?: string;
}

const PlaylistView: React.FC<PlaylistViewProps> = ({ playlistId: propPlaylistId }) => {
  const params = useParams<{ playlistId: string }>();
  const navigate = useNavigate();
  // Use prop if provided, otherwise fall back to route params
  const playlistId = propPlaylistId || params.playlistId;
  const { playSong, currentSong, isPlaying, togglePlay } = usePlayerStore();
  const { deletePlaylist, removeSongFromPlaylist } = useLibraryStore();

  const playlist = playlistId ? getPlaylistById(playlistId) : null;
  const isCurrentPlaylistPlaying =
    currentSong && playlist?.songs.some((s) => s.id === currentSong.id);

  if (!playlist) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[60vh]">
        <h2 className="text-2xl font-bold text-white mb-4">Playlist not found</h2>
        <button
          onClick={() => navigate(-1)}
          className="px-6 py-2 bg-gradient-to-r from-bf-purple to-bf-blue rounded-lg text-white font-medium"
        >
          Go Back
        </button>
      </div>
    );
  }

  const totalDuration = playlist.songs.reduce((acc, song) => acc + song.duration, 0);
  const hours = Math.floor(totalDuration / 3600);
  const minutes = Math.floor((totalDuration % 3600) / 60);

  const handlePlayAll = () => {
    if (playlist.songs.length > 0) {
      if (isCurrentPlaylistPlaying) {
        togglePlay();
      } else {
        playSong(playlist.songs[0], playlist.songs);
      }
    }
  };

  const handleShufflePlay = () => {
    if (playlist.songs.length > 0) {
      const shuffled = [...playlist.songs].sort(() => Math.random() - 0.5);
      playSong(shuffled[0], shuffled);
    }
  };

  const handleDeletePlaylist = () => {
    if (window.confirm(`Delete playlist "${playlist.name}"?`)) {
      deletePlaylist(playlist.id);
      navigate('/library');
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
          onClick={() => navigate(-1)}
          className="p-2 rounded-full hover:bg-bf-glass-hover text-gray-400 mb-2"
        >
          <ArrowLeft size={24} />
        </button>

        <img
          src={playlist.coverUrl}
          alt={playlist.name}
          className="w-48 h-48 rounded-xl shadow-2xl object-cover glow-purple"
        />

        <div className="flex-1">
          <span className="text-sm font-medium text-bf-purple-light uppercase tracking-wider">
            Playlist
          </span>
          <h1 className="text-4xl md:text-6xl font-bold text-white mt-2 mb-4">
            {playlist.name}
          </h1>

          {playlist.description && (
            <p className="text-gray-400 mb-4">{playlist.description}</p>
          )}

          <div className="flex items-center gap-4 text-sm text-gray-400">
            <span>{playlist.songs.length} songs</span>
            <span>•</span>
            <span>
              {hours > 0 ? `${hours} hr ` : ''}
              {minutes} min
            </span>
            <span>•</span>
            <span>Created {playlist.createdAt.toLocaleDateString()}</span>
          </div>
        </div>
      </motion.div>

      {/* Actions */}
      <div className="flex items-center gap-4">
        <motion.button
          onClick={handlePlayAll}
          className="flex items-center gap-2 px-8 py-3 bg-gradient-to-r from-bf-purple to-bf-blue rounded-full text-white font-semibold shadow-lg glow-purple"
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
        >
          {isCurrentPlaylistPlaying ? (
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

        <motion.button
          onClick={handleShufflePlay}
          className="px-6 py-3 glass rounded-full text-gray-300 hover:text-white flex items-center gap-2"
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
        >
          <Shuffle size={20} />
          Shuffle
        </motion.button>

        <motion.button
          onClick={handleDeletePlaylist}
          className="px-6 py-3 glass rounded-full text-red-400 hover:text-red-300"
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
        >
          Delete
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

        {playlist.songs.length === 0 ? (
          <div className="py-12 text-center text-gray-400">
            <p>No songs in this playlist yet</p>
            <p className="text-sm mt-2">Add songs from your library</p>
          </div>
        ) : (
          <div>
            {playlist.songs.map((song, index) => {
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
                  onClick={() => playSong(song, playlist.songs)}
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
                        removeSongFromPlaylist(playlist.id, song.id);
                      }}
                      className="p-1 text-gray-500 hover:text-red-400 text-sm"
                      title="Remove from playlist"
                    >
                      ×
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

export default PlaylistView;
