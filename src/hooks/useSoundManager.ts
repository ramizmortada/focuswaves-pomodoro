import { useCallback, useState } from 'react';
import { useYouTubePlayer } from './useYouTubePlayer';

export const useSoundManager = () => {
  const [currentSound, setCurrentSound] = useState<string | null>(null);
  const { isReady, loadSound: loadVideo, playSound: play, pauseSound: pause, setVolume } = useYouTubePlayer();

  const loadSound = useCallback((soundId: string) => {
    if (soundId && soundId !== 'none' && soundId !== currentSound) {
      loadVideo(soundId);
      setCurrentSound(soundId);
    } else if (soundId === 'none') {
      setCurrentSound(null);
    }
  }, [loadVideo, currentSound]);

  const playSound = useCallback(() => {
    if (currentSound) {
      play();
    }
  }, [currentSound, play]);

  const pauseSound = useCallback(() => {
    pause();
  }, [pause]);

  return {
    loadSound,
    playSound,
    pauseSound,
    setVolume,
    isReady
  };
};