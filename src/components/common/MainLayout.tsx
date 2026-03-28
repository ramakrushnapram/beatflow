import React from 'react';
import { motion } from 'framer-motion';
import Sidebar from './Sidebar';
import Player from '../player/Player';
import { useUIStore } from '../../store/useStore';
import HomeView from '../library/HomeView';
import SearchView from '../search/SearchView';
import LibraryView from '../library/LibraryView';
import PlaylistView from '../library/PlaylistView';
import LikedSongsView from '../library/LikedSongsView';

interface MainLayoutProps {
  children?: React.ReactNode;
}

const MainLayout: React.FC<MainLayoutProps> = () => {
  const { currentView, sidebarCollapsed } = useUIStore();

  const renderView = () => {
    switch (currentView) {
      case 'home':
        return <HomeView />;
      case 'search':
        return <SearchView />;
      case 'library':
        return <LibraryView />;
      default:
        if (currentView.startsWith('playlist-')) {
          const playlistId = currentView.replace('playlist-', '');
          return <PlaylistView playlistId={playlistId} />;
        }
        if (currentView === 'liked') {
          return <LikedSongsView />;
        }
        return <HomeView />;
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-bf-black via-bf-dark to-bf-purple-dark">
      {/* Background Orbs */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none z-0">
        <motion.div
          className="absolute w-96 h-96 bg-bf-purple/20 rounded-full blur-3xl top-0 right-0"
          animate={{
            x: [0, 30, 0],
            y: [0, -30, 0],
          }}
          transition={{
            duration: 8,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
        />
        <motion.div
          className="absolute w-80 h-80 bg-bf-blue/15 rounded-full blur-3xl bottom-0 left-10"
          animate={{
            x: [0, -20, 0],
            y: [0, 20, 0],
          }}
          transition={{
            duration: 10,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
        />
        <motion.div
          className="absolute w-64 h-64 bg-bf-pink/10 rounded-full blur-3xl top-1/2 left-1/2"
          animate={{
            scale: [1, 1.2, 1],
            opacity: [0.3, 0.5, 0.3],
          }}
          transition={{
            duration: 6,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
        />
      </div>

      <div className="flex relative z-10">
        <Sidebar />

        <motion.main
          className={`flex-1 transition-all duration-300 ${
            sidebarCollapsed ? 'ml-20' : 'ml-64'
          }`}
          initial={false}
        >
          <div className="p-8 pb-32">
            {renderView()}
          </div>
        </motion.main>
      </div>

      <Player />
    </div>
  );
};

export default MainLayout;
