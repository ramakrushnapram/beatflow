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
  const isPlayingRef = useRef(false);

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

  // Keep ref sync with isPlaying to avoid closure staleness
  useEffect(() => {
    isPlayingRef.current = isPlaying;
  }, [isPlaying]);

  // Debug: Log state changes
  useEffect(() => {
    console.log('[AudioProvider] currentSong:', currentSong?.title, 'isPlaying:', isPlaying);
  }, [currentSong, isPlaying]);

  // Initialize or change audio source
  useEffect(() => {
    if (!currentSong) return;

    console.log('[AudioProvider] Loading song:', currentSong.title, 'URL:', currentSong.audioUrl);

    // Unload previous sound
    if (soundRef.current) {
      console.log('[AudioProvider] Unloading previous sound');
      soundRef.current.unload();
    }

    // Create new Howl instance
    const howl = new Howl({
      src: [currentSong.audioUrl],
      html5: true,
      volume: volume,
      preload: true,
      onload: () => {
        console.log('[AudioProvider] Sound loaded, duration:', howl.duration());
        if (soundRef.current) {
          setDuration(howl.duration() || currentSong.duration);
          // Auto-play if isPlaying was true when we started
          if (isPlayingRef.current) {
            console.log('[AudioProvider] Auto-playing after load');
            howl.play();
          }
        }
      },
      onloaderror: (id: number, error: any) => {
        console.error('[AudioProvider] Error loading audio:', error, 'soundId:', id);
        setIsPlaying(false);
      },
      onplay: () => {
        console.log('[AudioProvider] Sound started playing');
        setIsPlaying(true);
        // Add to recently played
        addToRecentlyPlayed(currentSong);
      },
      onpause: () => {
        console.log('[AudioProvider] Sound paused');
        setIsPlaying(false);
      },
      onstop: () => {
        console.log('[AudioProvider] Sound stopped');
        setIsPlaying(false);
      },
      onend: () => {
        console.log('[AudioProvider] Sound ended naturally');
        if (repeat === 'one') {
          console.log('[AudioProvider] Repeating one');
          howl.seek(0);
          howl.play();
        } else {
          playNext();
        }
      },
      onplayerror: (id: number, error: any) => {
        console.error('[AudioProvider] Play error:', error, 'soundId:', id);
        setIsPlaying(false);
      },
    });

    soundRef.current = howl;

    // Return cleanup function
    return () => {
      console.log('[AudioProvider] Cleaning up sound effect');
      if (soundRef.current) {
        soundRef.current.unload();
        soundRef.current = null;
      }
    };
  }, [currentSong?.id, volume, repeat, playNext, addToRecentlyPlayed, setDuration]);

  // Handle play/pause state changes
  useEffect(() => {
    if (!soundRef.current) {
      console.log('[AudioProvider] No sound to control');
      return;
    }

    console.log('[AudioProvider] isPlaying changed to:', isPlaying);

    if (isPlaying) {
      soundRef.current.play();
      console.log('[AudioProvider] Playing sound (via isPlaying effect)');
      startProgressTracking();
    } else {
      soundRef.current.pause();
      console.log('[AudioProvider] Paused sound');
      stopProgressTracking();
    }
  }, [isPlaying]);

  // Handle volume changes
  useEffect(() => {
    if (soundRef.current) {
      Howler.volume(volume);
      console.log('[AudioProvider] Volume set to:', volume);
    }
  }, [volume]);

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
