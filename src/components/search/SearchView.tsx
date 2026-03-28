import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Search as SearchIcon, Play } from 'lucide-react';
import { usePlayerStore } from '../../store/useStore';
import { mockSongs, mockAlbums, mockArtists, searchSongs } from '../../data/mockData';
import type { Song, Album, Artist } from '../../types';

type SearchTab = 'all' | 'songs' | 'albums' | 'artists';

const SearchView: React.FC = () => {
  const [query, setQuery] = useState('');
  const [activeTab, setActiveTab] = useState<SearchTab>('all');
  const { playSong } = usePlayerStore();

  const searchResults = useMemo(() => {
    if (!query.trim()) {
      return {
        songs: mockSongs,
        albums: mockAlbums,
        artists: mockArtists,
      };
    }

    const lowerQuery = query.toLowerCase();

    const songs = searchSongs(query);
    const albums = mockAlbums.filter(
      album =>
        album.title.toLowerCase().includes(lowerQuery) ||
        album.artist.toLowerCase().includes(lowerQuery)
    );
    const artists = mockArtists.filter(
      artist =>
        artist.name.toLowerCase().includes(lowerQuery) ||
        artist.genre.toLowerCase().includes(lowerQuery)
    );

    return { songs, albums, artists };
  }, [query]);

  const tabs: { key: SearchTab; label: string; count: number }[] = [
    { key: 'all', label: 'All', count: searchResults.songs.length + searchResults.albums.length + searchResults.artists.length },
    { key: 'songs', label: 'Songs', count: searchResults.songs.length },
    { key: 'albums', label: 'Albums', count: searchResults.albums.length },
    { key: 'artists', label: 'Artists', count: searchResults.artists.length },
  ];

  const handlePlaySong = (song: Song) => {
    playSong(song, searchResults.songs);
  };

  const handlePlayAlbum = (album: Album) => {
    if (album.songs.length > 0) {
      playSong(album.songs[0], album.songs);
    }
  };

  const hasResults =
    searchResults.songs.length > 0 ||
    searchResults.albums.length > 0 ||
    searchResults.artists.length > 0;

  return (
    <div className="space-y-6">
      {/* Search Header */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="space-y-4"
      >
        <h1 className="text-4xl font-bold text-white">Search</h1>

        {/* Search Input */}
        <div className="relative max-w-xl">
          <SearchIcon
            size={20}
            className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
          />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search songs, albums, artists..."
            className="w-full pl-12 pr-4 py-3 bg-bf-glass border border-bf-border rounded-xl text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-bf-purple/50 focus:border-bf-purple transition-all"
          />
        </div>

        {/* Tabs */}
        <div className="flex gap-2 border-b border-bf-border pb-2">
          {tabs.map((tab) => (
            <button
              key={tab.key}
              onClick={() => setActiveTab(tab.key)}
              className={`px-4 py-2 rounded-lg transition-colors ${
                activeTab === tab.key
                  ? 'bg-gradient-to-r from-bf-purple/30 to-bf-blue/30 text-white'
                  : 'text-gray-400 hover:text-white'
              }`}
            >
              <span className="font-medium">{tab.label}</span>
              {tab.count > 0 && (
                <span className="ml-2 text-sm text-gray-500">({tab.count})</span>
              )}
            </button>
          ))}
        </div>
      </motion.div>

      {/* Results */}
      <AnimatePresence mode="wait">
        {!hasResults ? (
          <motion.div
            key="empty"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="text-center py-20"
          >
            <SearchIcon size={64} className="mx-auto text-gray-600 mb-4" />
            <p className="text-gray-400 text-lg">
              {query.trim() ? `No results found for "${query}"` : 'Start searching...'}
            </p>
          </motion.div>
        ) : (
          <motion.div
            key="results"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="space-y-8"
          >
            {/* Songs */}
            {(activeTab === 'all' || activeTab === 'songs') &&
              searchResults.songs.length > 0 && (
                <section>
                  <h2 className="text-xl font-bold text-white mb-4">
                    {activeTab === 'all' ? 'Songs' : `Songs (${searchResults.songs.length})`}
                  </h2>
                  <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4">
                    {searchResults.songs.slice(0, activeTab === 'all' ? 5 : undefined).map((song, idx) => (
                      <SongCard
                        key={song.id}
                        song={song}
                        delay={idx}
                        onClick={() => handlePlaySong(song)}
                      />
                    ))}
                  </div>
                </section>
              )}

            {/* Albums */}
            {(activeTab === 'all' || activeTab === 'albums') &&
              searchResults.albums.length > 0 && (
                <section>
                  <h2 className="text-xl font-bold text-white mb-4">
                    {activeTab === 'all' ? 'Albums' : `Albums (${searchResults.albums.length})`}
                  </h2>
                  <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4">
                    {searchResults.albums.slice(0, activeTab === 'all' ? 4 : undefined).map((album, idx) => (
                      <AlbumCard
                        key={album.id}
                        album={album}
                        delay={idx}
                        onClick={() => handlePlayAlbum(album)}
                      />
                    ))}
                  </div>
                </section>
              )}

            {/* Artists */}
            {(activeTab === 'all' || activeTab === 'artists') &&
              searchResults.artists.length > 0 && (
                <section>
                  <h2 className="text-xl font-bold text-white mb-4">
                    {activeTab === 'all' ? 'Artists' : `Artists (${searchResults.artists.length})`}
                  </h2>
                  <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6 gap-4">
                    {searchResults.artists.slice(0, activeTab === 'all' ? 6 : undefined).map((artist, idx) => (
                      <ArtistCard key={artist.id} artist={artist} delay={idx} />
                    ))}
                  </div>
                </section>
              )}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

const SongCard: React.FC<{
  song: Song;
  delay: number;
  onClick: () => void;
}> = ({ song, delay, onClick }) => (
  <motion.div
    initial={{ opacity: 0, scale: 0.9 }}
    animate={{ opacity: 1, scale: 1 }}
    transition={{ delay: delay * 0.1 }}
    whileHover={{ scale: 1.03, y: -4 }}
    className="glass rounded-xl p-4 cursor-pointer group"
    onClick={onClick}
  >
    <div className="relative mb-3">
      <img
        src={song.coverUrl}
        alt={song.title}
        className="w-full aspect-square object-cover rounded-lg shadow-lg"
      />
      <motion.div
        className="absolute inset-0 bg-black/40 rounded-lg flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity"
        initial={false}
      >
        <motion.div
          className="w-10 h-10 rounded-full bg-gradient-to-r from-bf-purple to-bf-blue flex items-center justify-center shadow-lg"
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
        >
          <Play size={20} className="text-white ml-0.5" />
        </motion.div>
      </motion.div>
    </div>
    <h3 className="text-white font-medium truncate">{song.title}</h3>
    <p className="text-gray-400 text-sm truncate">{song.artist}</p>
  </motion.div>
);

const AlbumCard: React.FC<{
  album: Album;
  delay: number;
  onClick: () => void;
}> = ({ album, delay, onClick }) => (
  <motion.div
    initial={{ opacity: 0, scale: 0.9 }}
    animate={{ opacity: 1, scale: 1 }}
    transition={{ delay: delay * 0.1 }}
    whileHover={{ scale: 1.03, y: -4 }}
    className="glass rounded-xl p-4 cursor-pointer group"
    onClick={onClick}
  >
    <div className="relative mb-3">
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
          className="w-10 h-10 rounded-full bg-gradient-to-r from-bf-purple to-bf-blue flex items-center justify-center shadow-lg"
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
        >
          <Play size={20} className="text-white ml-0.5" />
        </motion.div>
      </motion.div>
    </div>
    <h3 className="text-white font-medium truncate">{album.title}</h3>
    <p className="text-gray-400 text-sm truncate">{album.artist}</p>
  </motion.div>
);

const ArtistCard: React.FC<{ artist: Artist; delay: number }> = ({ artist, delay }) => (
  <motion.div
    initial={{ opacity: 0, scale: 0.9 }}
    animate={{ opacity: 1, scale: 1 }}
    transition={{ delay: delay * 0.1 }}
    whileHover={{ scale: 1.03, y: -4 }}
    className="glass rounded-xl p-4 cursor-pointer group text-center"
  >
    <div className="relative mb-3">
      <img
        src={artist.imageUrl}
        alt={artist.name}
        className="w-full aspect-square object-cover rounded-full shadow-lg"
      />
      <motion.div
        className="absolute inset-0 bg-black/40 rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity"
        initial={false}
      >
        <motion.div
          className="w-10 h-10 rounded-full bg-gradient-to-r from-bf-purple to-bf-blue flex items-center justify-center shadow-lg"
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
        >
          <Play size={20} className="text-white ml-0.5" />
        </motion.div>
      </motion.div>
    </div>
    <h3 className="text-white font-medium truncate">{artist.name}</h3>
    <p className="text-gray-400 text-sm">{artist.genre}</p>
  </motion.div>
);

export default SearchView;
