import React from 'react';
import { motion } from 'framer-motion';
import { Clock, Heart, ListMusic } from 'lucide-react';
import { useLibraryStore } from '../../store/useStore';
import { useUIStore } from '../../store/useStore';
import PlaylistCard from './PlaylistCard';

const LibraryView: React.FC = () => {
  const { playlists, likedSongs, recentlyPlayed } = useLibraryStore();
  const { setCurrentView } = useUIStore();

  const handleViewLiked = () => {
    setCurrentView('liked');
  };

  const handleViewRecentlyPlayed = () => {
    // Could navigate to a "recently played" view or just show in a modal
    alert(`You have ${recentlyPlayed.length} recently played songs`);
  };

  return (
    <div className="space-y-8">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <h1 className="text-4xl font-bold text-white mb-2">Your Library</h1>
        <p className="text-gray-400 text-lg">
          {playlists.length} playlists • {likedSongs.length} liked songs
        </p>
      </motion.div>

      {/* Quick Access */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="glass rounded-xl p-6 cursor-pointer group hover:bg-bf-glass-hover transition-all"
          onClick={handleViewLiked}
          whileHover={{ scale: 1.02 }}
        >
          <div className="flex items-center gap-4">
            <div className="w-16 h-16 rounded-lg bg-gradient-to-br from-pink-500 to-purple-600 flex items-center justify-center shadow-lg glow-pink">
              <Heart size={32} className="text-white" fill="white" />
            </div>
            <div>
              <h3 className="text-xl font-bold text-white group-hover:text-bf-pink transition-colors">
                Liked Songs
              </h3>
              <p className="text-gray-400">{likedSongs.length} songs</p>
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="glass rounded-xl p-6 cursor-pointer group hover:bg-bf-glass-hover transition-all"
          onClick={handleViewRecentlyPlayed}
          whileHover={{ scale: 1.02 }}
        >
          <div className="flex items-center gap-4">
            <div className="w-16 h-16 rounded-lg bg-gradient-to-br from-blue-500 to-cyan-600 flex items-center justify-center shadow-lg glow-blue">
              <Clock size={32} className="text-white" />
            </div>
            <div>
              <h3 className="text-xl font-bold text-white group-hover:text-bf-blue transition-colors">
                Recently Played
              </h3>
              <p className="text-gray-400">{recentlyPlayed.length} songs</p>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Playlists */}
      <section>
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-2xl font-bold text-white">Your Playlists</h2>
        </div>

        {playlists.length === 0 ? (
          <div className="text-center py-12 glass rounded-xl">
            <ListMusic size={48} className="mx-auto text-gray-600 mb-4" />
            <p className="text-gray-400 mb-4">No playlists yet</p>
            <p className="text-sm text-gray-500">
              Create your first playlist to start organizing your music
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4">
            {playlists.map((playlist, idx) => (
              <motion.div
                key={playlist.id}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: idx * 0.05 }}
              >
                <PlaylistCard playlist={playlist} />
              </motion.div>
            ))}
          </div>
        )}
      </section>
    </div>
  );
};

export default LibraryView;
