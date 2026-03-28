import React from 'react';
import { motion } from 'framer-motion';
import {
  Home,
  Search,
  Library,
  PlusCircle,
  Heart,
  Music2,
  ChevronLeft,
  ChevronRight,
  Disc3,
} from 'lucide-react';
import { useUIStore } from '../../store/useStore';
import { useLibraryStore } from '../../store/useStore';

interface NavItem {
  icon: React.ReactNode;
  label: string;
  view: string;
}

const Sidebar: React.FC = () => {
  const { currentView, setCurrentView, sidebarCollapsed, toggleSidebar } = useUIStore();
  const { playlists, createPlaylist } = useLibraryStore();

  const mainNavItems: NavItem[] = [
    { icon: <Home size={24} />, label: 'Home', view: 'home' },
    { icon: <Search size={24} />, label: 'Search', view: 'search' },
    { icon: <Library size={24} />, label: 'Library', view: 'library' },
    { icon: <Disc3 size={24} />, label: 'Telugu', view: 'telugu' },
  ];

  const handleNavClick = (view: string) => {
    setCurrentView(view);
  };

  const handleCreatePlaylist = () => {
    const name = prompt('Enter playlist name:');
    if (name) {
      createPlaylist(name, 'My custom playlist');
    }
  };

  const sidebarVariants = {
    expanded: { width: '260px' },
    collapsed: { width: '80px' },
  };

  return (
    <motion.div
      className="fixed left-0 top-0 h-full glass border-r border-bf-border z-40 flex flex-col"
      initial="expanded"
      animate={sidebarCollapsed ? 'collapsed' : 'expanded'}
      variants={sidebarVariants}
      transition={{ type: 'spring', stiffness: 300, damping: 30 }}
    >
      {/* Logo */}
      <div className="p-6 flex items-center justify-between">
        <motion.div
          className="flex items-center gap-3"
          animate={{ opacity: sidebarCollapsed ? 0 : 1 }}
          transition={{ duration: 0.2 }}
        >
          <div className="w-10 h-10 rounded-full bg-gradient-to-br from-bf-purple via-bf-blue to-bf-pink flex items-center justify-center glow-purple">
            <Music2 size={24} className="text-white" />
          </div>
          <span className="text-2xl font-bold gradient-text">BeatFlow</span>
        </motion.div>

        <motion.button
          onClick={toggleSidebar}
          className="p-2 rounded-full hover:bg-bf-glass-hover transition-colors"
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.95 }}
        >
          {sidebarCollapsed ? <ChevronRight size={20} /> : <ChevronLeft size={20} />}
        </motion.button>
      </div>

      {/* Main Navigation */}
      <nav className="px-3 py-4">
        <ul className="space-y-2">
          {mainNavItems.map((item) => {
            const isActive = currentView === item.view;
            return (
              <motion.li key={item.view}>
                <button
                  onClick={() => handleNavClick(item.view)}
                  className={`w-full flex items-center gap-4 px-4 py-3 rounded-xl transition-all duration-200 ${
                    isActive
                      ? 'bg-gradient-to-r from-bf-purple/20 to-bf-blue/20 text-white glow-purple'
                      : 'hover:bg-bf-glass-hover text-gray-400 hover:text-white'
                  }`}
                  title={sidebarCollapsed ? item.label : undefined}
                >
                  <span className={isActive ? 'text-bf-purple-light' : ''}>
                    {item.icon}
                  </span>
                  <motion.span
                    animate={{ opacity: sidebarCollapsed ? 0 : 1 }}
                    transition={{ duration: 0.2 }}
                    className={`font-medium ${isActive ? 'text-white' : ''}`}
                  >
                    {item.label}
                  </motion.span>
                </button>
              </motion.li>
            );
          })}
        </ul>
      </nav>

      {/* Divider */}
      <div className="mx-6 h-px bg-bf-border" />

      {/* Playlists Section */}
      <div className="flex-1 overflow-y-auto px-3 py-4">
        <motion.button
          onClick={handleCreatePlaylist}
          className="w-full flex items-center gap-4 px-4 py-3 rounded-xl hover:bg-bf-glass-hover text-gray-400 hover:text-white transition-all duration-200 mb-4"
          whileHover={{ scale: 1.02 }}
          title={sidebarCollapsed ? 'Create Playlist' : undefined}
        >
          <PlusCircle size={24} />
          <motion.span
            animate={{ opacity: sidebarCollapsed ? 0 : 1 }}
            transition={{ duration: 0.2 }}
          >
            Create Playlist
          </motion.span>
        </motion.button>

        <motion.button
          onClick={() => {
            const likedSongs: any[] = useLibraryStore.getState().likedSongs;
            if (likedSongs.length > 0) {
              handleNavClick('liked');
            } else {
              alert('No liked songs yet. Start liking songs to see them here!');
            }
          }}
          className="w-full flex items-center gap-4 px-4 py-3 rounded-xl hover:bg-bf-glass-hover text-gray-400 hover:text-white transition-all duration-200"
          title={sidebarCollapsed ? 'Liked Songs' : undefined}
        >
          <Heart size={24} className="text-bf-pink" />
          <motion.span
            animate={{ opacity: sidebarCollapsed ? 0 : 1 }}
            transition={{ duration: 0.2 }}
            className="font-medium"
          >
            Liked Songs
          </motion.span>
        </motion.button>
      </div>

      {/* Playlists List */}
      <div className="px-3 pb-6 overflow-y-auto">
        <motion.h3
          className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-3 px-4"
          animate={{ opacity: sidebarCollapsed ? 0 : 1 }}
          transition={{ duration: 0.2 }}
        >
          Your Playlists
        </motion.h3>
        <ul className="space-y-1">
          {playlists.map((playlist) => (
            <motion.li key={playlist.id}>
              <button
                onClick={() => handleNavClick(`playlist-${playlist.id}`)}
                className="w-full text-left px-4 py-2 rounded-lg hover:bg-bf-glass-hover text-gray-400 hover:text-white transition-all text-sm truncate"
                title={sidebarCollapsed ? playlist.name : undefined}
              >
                <motion.span
                  animate={{ opacity: sidebarCollapsed ? 0 : 1 }}
                  transition={{ duration: 0.2 }}
                >
                  {playlist.name}
                </motion.span>
              </button>
            </motion.li>
          ))}
        </ul>
      </div>
    </motion.div>
  );
};

export default Sidebar;
