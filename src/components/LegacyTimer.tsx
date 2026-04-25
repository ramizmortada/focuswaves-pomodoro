import { useEffect } from 'react';
import { useTimer } from '@/hooks/useTimer';
import { useSoundManager } from '@/hooks/useSoundManager';
import { useAppState } from '@/providers/AppStateProvider';

interface LegacyTimerProps {
  onComplete?: () => void;
}

export function LegacyTimer({ onComplete }: LegacyTimerProps) {
  const { state } = useAppState();
  const { isRunning, formattedTime, handlePlayPause, handleReset } = useTimer({
    onComplete
  });

  const { loadSound, playSound, pauseSound } = useSoundManager();

  // Load appropriate sound when mode changes
  useEffect(() => {
    const soundId = state.currentMode === 'focus' 
      ? state.focusSound 
      : state.breakSound;
    
    const wasRunning = isRunning;
    if (wasRunning) {
      pauseSound();
    }
    
    loadSound(soundId);
    
    if (wasRunning) {
      playSound();
    }
  }, [state.currentMode, state.focusSound, state.breakSound, isRunning, loadSound, playSound, pauseSound]);

  // Handle sound playback with timer state
  useEffect(() => {
    if (isRunning) {
      playSound();
    } else {
      pauseSound();
    }
  }, [isRunning, playSound, pauseSound]);

  return (
    <div>
      <div>{formattedTime}</div>
      <button onClick={handlePlayPause}>
        {isRunning ? 'Pause' : 'Start'}
      </button>
      <button onClick={handleReset}>Reset</button>
    </div>
  );
}