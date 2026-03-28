import React, { createContext, useContext, useEffect, useRef, useCallback } from 'react';
import { Howl, Howler } from 'howler';
import { usePlayerStore } from '../store/useStore';
import { useLibraryStore } from '../store/useStore';

interface AudioContextType {
  sound: Howl | null;
  seek: (time: number) => void;
  play: () => void;
  pause: () => void;
  togglePlay: () => void;
  stop: () => void;
  fadeIn: () => void;
  audioRef: React.RefObject<Howl | null>;
}

const AudioContext = createContext<AudioContextType | null>(null);

export const useAudio = (): AudioContextType => {
  const context = useContext(AudioContext);
  if (!context) {
    throw new Error('useAudio must be used within an AudioProvider');
  }
  return context;
};

interface AudioProviderProps {
  children: React.ReactNode;
}

export const AudioProvider: React.FC<AudioProviderProps> = ({ children }) => {
  const soundRef = useRef<Howl | null>(null);
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);

  const {
    currentSong,
    isPlaying,
    volume,
    repeat,
    setProgress,
    setDuration,
    setIsPlaying,
    playNext,
  } = usePlayerStore();

  const { addToRecentlyPlayed } = useLibraryStore();

  // Initialize or change audio source
  useEffect(() => {
    if (currentSong) {
      // Unload previous sound
      if (soundRef.current) {
        soundRef.current.unload();
      }

      // Create new Howl instance
      soundRef.current = new Howl({
        src: [currentSong.audioUrl],
        html5: true,
        volume: volume,
        onload: () => {
          if (soundRef.current) {
            setDuration(soundRef.current.duration() || currentSong.duration);
          }
        },
        onloaderror: (_id: number, error: any) => {
          console.error('Error loading audio:', error);
          setIsPlaying(false);
        },
        onplay: () => {
          setIsPlaying(true);
          // Add to recently played
          addToRecentlyPlayed(currentSong);
        },
        onpause: () => setIsPlaying(false),
        onstop: () => setIsPlaying(false),
        onend: () => {
          if (repeat === 'one') {
            soundRef.current?.seek(0);
            soundRef.current?.play();
          } else {
            playNext();
          }
        },
      });

      // Start playing if isPlaying is true
      if (isPlaying) {
        soundRef.current.play();
      }
    }

    return () => {
      if (soundRef.current) {
        soundRef.current.unload();
      }
    };
  }, [currentSong?.id]);

  // Handle play/pause state changes
  useEffect(() => {
    if (!soundRef.current) return;

    if (isPlaying) {
      soundRef.current.play();
      startProgressTracking();
    } else {
      soundRef.current.pause();
      stopProgressTracking();
    }
  }, [isPlaying]);

  // Handle volume changes
  useEffect(() => {
    if (soundRef.current) {
      Howler.volume(volume);
    }
  }, [volume]);

  // Progress tracking
  const startProgressTracking = useCallback(() => {
    stopProgressTracking();
    intervalRef.current = setInterval(() => {
      if (soundRef.current && soundRef.current.playing()) {
        const seek = soundRef.current.seek() as number;
        setProgress(seek);
      }
    }, 100);
  }, []);

  const stopProgressTracking = useCallback(() => {
    if (intervalRef.current) {
      clearInterval(intervalRef.current);
      intervalRef.current = null;
    }
  }, []);

  // Seek function
  const seek = useCallback((time: number) => {
    if (soundRef.current) {
      soundRef.current.seek(time);
      setProgress(time);
    }
  }, []);

  // Play function
  const play = useCallback(() => {
    soundRef.current?.play();
    setIsPlaying(true);
  }, []);

  // Pause function
  const pause = useCallback(() => {
    soundRef.current?.pause();
    setIsPlaying(false);
  }, []);

  // Toggle play/pause
  const togglePlay = useCallback(() => {
    if (!soundRef.current) return;
    if (soundRef.current.playing()) {
      soundRef.current.pause();
      setIsPlaying(false);
    } else {
      soundRef.current.play();
      setIsPlaying(true);
    }
  }, []);

  // Stop function
  const stop = useCallback(() => {
    if (soundRef.current) {
      soundRef.current.stop();
      setProgress(0);
      setIsPlaying(false);
    }
  }, []);

  const value: AudioContextType = {
    sound: soundRef.current,
    seek,
    play,
    pause,
    togglePlay,
    stop,
    fadeIn: play,
    audioRef: soundRef,
  };

  return <AudioContext.Provider value={value}>{children}</AudioContext.Provider>;
};
