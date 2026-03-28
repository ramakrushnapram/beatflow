import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { AudioProvider } from './contexts/AudioContext';
import MainLayout from './components/common/MainLayout';
import HomeView from './components/library/HomeView';
import SearchView from './components/search/SearchView';
import LibraryView from './components/library/LibraryView';
import PlaylistView from './components/library/PlaylistView';
import LikedSongsView from './components/library/LikedSongsView';
import TeluguSongsView from './components/library/TeluguSongsView';
import './index.css';

function App() {
  return (
    <AudioProvider>
      <Router>
        <Routes>
          <Route path="/" element={<MainLayout />}>
            <Route index element={<HomeView />} />
            <Route path="search" element={<SearchView />} />
            <Route path="library" element={<LibraryView />} />
            <Route path="playlist/:playlistId" element={<PlaylistView />} />
            <Route path="liked" element={<LikedSongsView />} />
            <Route path="telugu" element={<TeluguSongsView />} />
          </Route>
        </Routes>
      </Router>
    </AudioProvider>
  );
}

export default App;
