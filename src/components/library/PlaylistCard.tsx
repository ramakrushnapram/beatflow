import React from 'react';
import { motion } from 'framer-motion';
import { Play, Clock } from 'lucide-react';
import type { Playlist } from '../../types';
import { usePlayerStore } from '../../store/useStore';

interface PlaylistCardProps {
  playlist: Playlist;
  showDetails?: boolean;
}

const PlaylistCard: React.FC<PlaylistCardProps> = ({ playlist, showDetails = true }) => {
  const { playSong } = usePlayerStore();

  const handlePlay = () => {
    if (playlist.songs.length > 0) {
      playSong(playlist.songs[0], playlist.songs);
    }
  };

  const totalDuration = playlist.songs.reduce((acc, song) => acc + song.duration, 0);
  const hours = Math.floor(totalDuration / 3600);
  const minutes = Math.floor((totalDuration % 3600) / 60);
  const durationText =
    hours > 0
      ? `${hours} hr ${minutes} min`
      : `${minutes} min ${Math.floor(totalDuration % 60)} sec`;

  return (
    <motion.div
      className="glass rounded-xl p-4 cursor-pointer group"
      whileHover={{ scale: 1.03, y: -4 }}
      transition={{ duration: 0.2 }}
    >
      <div className="relative mb-4">
        <img
          src={playlist.coverUrl}
          alt={playlist.name}
          className="w-full aspect-square object-cover rounded-lg shadow-lg"
        />
        <motion.div
          className="absolute inset-0 bg-black/40 rounded-lg flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity"
          initial={false}
        >
          <motion.button
            onClick={handlePlay}
            className="w-12 h-12 rounded-full bg-gradient-to-r from-bf-purple to-bf-blue flex items-center justify-center shadow-lg glow-purple"
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
          >
            <Play size={24} className="text-white ml-1" />
          </motion.button>
        </motion.div>
        {playlist.songs.length > 0 && (
          <div className="absolute bottom-2 right-2 bg-black/60 backdrop-blur-sm rounded-md px-2 py-1 text-xs text-gray-300">
            {playlist.songs.length} songs
          </div>
        )}
      </div>

      <h3 className="text-white font-semibold truncate mb-1">{playlist.name}</h3>

      {showDetails && (
        <>
          <p className="text-gray-400 text-sm line-clamp-2 mb-2 min-h-[40px]">
            {playlist.description || 'No description'}
          </p>
          <div className="flex items-center gap-3 text-gray-500 text-xs">
            <Clock size={12} />
            <span>{durationText}</span>
          </div>
        </>
      )}
    </motion.div>
  );
};

export default PlaylistCard;
