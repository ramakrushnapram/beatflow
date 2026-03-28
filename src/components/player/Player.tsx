import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Play,
  Pause,
  SkipBack,
  SkipForward,
  Shuffle,
  Repeat,
  Repeat1,
  Volume2,
  VolumeX,
  Volume1,
  Heart,
  ListMusic,
} from 'lucide-react';
import { usePlayerStore } from '../../store/useStore';
import { useLibraryStore } from '../../store/useStore';
import { useAudio } from '../../contexts/AudioContext';
import { formatTime } from '../../utils/formatTime';

const Player: React.FC = () => {
  const {
    currentSong,
    isPlaying,
    volume,
    progress,
    shuffle,
    repeat,
    togglePlay,
    setVolume,
    toggleShuffle,
    cycleRepeat,
    playNext,
    playPrevious,
  } = usePlayerStore();

  const { toggleLike, isLiked } = useLibraryStore();
  const { seek } = useAudio();

  const [showVolume, setShowVolume] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [previousVolume, setPreviousVolume] = useState(volume);

  useEffect(() => {
    if (isMuted) {
      setPreviousVolume(volume);
      setVolume(0);
    } else {
      setVolume(previousVolume);
    }
  }, [isMuted]);

  const handleSeek = (e: React.ChangeEvent<HTMLInputElement>) => {
    const time = parseFloat(e.target.value);
    seek(time);
  };

  const handleVolumeChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const vol = parseFloat(e.target.value);
    setVolume(vol);
    setIsMuted(vol === 0);
  };

  const VolumeIcon = volume === 0 ? VolumeX : volume < 0.5 ? Volume1 : Volume2;
  const RepeatIcon = repeat === 'one' ? Repeat1 : Repeat;

  const progressPercent = currentSong ? (progress / currentSong.duration) * 100 : 0;

  return (
    <AnimatePresence>
      {currentSong && (
        <motion.div
          className="fixed bottom-0 left-0 right-0 glass border-t border-bf-border z-50"
          initial={{ y: 100 }}
          animate={{ y: 0 }}
          exit={{ y: 100 }}
          transition={{ type: 'spring', damping: 30, stiffness: 300 }}
        >
          <div className="max-w-screen-2xl mx-auto px-6 py-4">
            <div className="flex items-center justify-between gap-6">
              {/* Song Info */}
              <motion.div
                className="flex items-center gap-4 flex-1 min-w-0"
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
              >
                <motion.img
                  src={currentSong.coverUrl}
                  alt={currentSong.title}
                  className="w-14 h-14 rounded-lg object-cover shadow-lg glow-purple"
                  whileHover={{ scale: 1.05, rotate: 2 }}
                  transition={{ duration: 0.2 }}
                />
                <div className="min-w-0">
                  <motion.h4
                    className="text-white font-semibold truncate"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                  >
                    {currentSong.title}
                  </motion.h4>
                  <motion.p
                    className="text-gray-400 text-sm truncate"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.1 }}
                  >
                    {currentSong.artist}
                  </motion.p>
                </div>
                <button
                  onClick={() => toggleLike(currentSong)}
                  className={`p-2 rounded-full transition-colors ${
                    isLiked(currentSong.id)
                      ? 'text-bf-pink glow-pink'
                      : 'text-gray-400 hover:text-bf-pink'
                  }`}
                >
                  <Heart
                    size={18}
                    fill={isLiked(currentSong.id) ? 'currentColor' : 'none'}
                  />
                </button>
              </motion.div>

              {/* Player Controls */}
              <div className="flex flex-col items-center gap-2 flex-1">
                <div className="flex items-center gap-4">
                  <motion.button
                    onClick={toggleShuffle}
                    className={`p-2 rounded-full transition-colors ${
                      shuffle
                        ? 'text-bf-purple-light glow-purple'
                        : 'text-gray-400 hover:text-white'
                    }`}
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    <Shuffle size={18} />
                  </motion.button>

                  <motion.button
                    onClick={playPrevious}
                    className="p-2 text-gray-400 hover:text-white transition-colors"
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    <SkipBack size={24} />
                  </motion.button>

                  <motion.button
                    onClick={togglePlay}
                    className="w-12 h-12 rounded-full bg-gradient-to-r from-bf-purple to-bf-blue flex items-center justify-center shadow-lg glow-purple"
                    whileHover={{ scale: 1.05, boxShadow: '0 0 25px rgba(168, 85, 247, 0.7)' }}
                    whileTap={{ scale: 0.95 }}
                  >
                    {isPlaying ? (
                      <Pause size={24} className="text-white" />
                    ) : (
                      <Play size={24} className="text-white ml-1" />
                    )}
                  </motion.button>

                  <motion.button
                    onClick={playNext}
                    className="p-2 text-gray-400 hover:text-white transition-colors"
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    <SkipForward size={24} />
                  </motion.button>

                  <motion.button
                    onClick={cycleRepeat}
                    className={`p-2 rounded-full transition-colors ${
                      repeat !== 'none'
                        ? 'text-bf-purple-light glow-purple'
                        : 'text-gray-400 hover:text-white'
                    }`}
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    <RepeatIcon size={18} />
                  </motion.button>
                </div>

                {/* Progress Bar */}
                <div className="w-full flex items-center gap-3">
                  <span className="text-xs text-gray-400 w-10 text-right">
                    {formatTime(progress)}
                  </span>
                  <div className="flex-1 relative group">
                    <input
                      type="range"
                      min={0}
                      max={currentSong.duration || 0}
                      value={progress}
                      onChange={handleSeek}
                      className="w-full h-1"
                      style={{
                        background: `linear-gradient(to right, #a855f7 ${progressPercent}%, rgba(255,255,255,0.2) ${progressPercent}%)`,
                      }}
                    />
                  </div>
                  <span className="text-xs text-gray-400 w-10">
                    {formatTime(currentSong.duration)}
                  </span>
                </div>
              </div>

              {/* Volume & Extra Controls */}
              <div className="flex items-center gap-4 flex-1 justify-end">
                <motion.button
                  className="p-2 text-gray-400 hover:text-white transition-colors"
                  whileHover={{ scale: 1.1 }}
                >
                  <ListMusic size={20} />
                </motion.button>

                <div
                  className="flex items-center gap-2"
                  onMouseEnter={() => setShowVolume(true)}
                  onMouseLeave={() => setShowVolume(false)}
                >
                  <motion.button
                    onClick={() => setIsMuted(!isMuted)}
                    className="p-2 text-gray-400 hover:text-white transition-colors"
                    whileHover={{ scale: 1.1 }}
                  >
                    <VolumeIcon size={20} />
                  </motion.button>

                  <AnimatePresence>
                    {showVolume && (
                      <motion.div
                        initial={{ width: 0, opacity: 0 }}
                        animate={{ width: 100, opacity: 1 }}
                        exit={{ width: 0, opacity: 0 }}
                        className="overflow-hidden"
                      >
                        <input
                          type="range"
                          min={0}
                          max={1}
                          step={0.01}
                          value={isMuted ? 0 : volume}
                          onChange={handleVolumeChange}
                          className="w-24"
                        />
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default Player;
