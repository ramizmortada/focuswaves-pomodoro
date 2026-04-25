"use client";

import { useEffect, useState } from 'react';
import { useTimer } from '@/hooks/useTimer';
import { useTimerMode } from '@/hooks/useTimerMode';
import { useYouTubePlayer } from '@/hooks/useYouTubePlayer';
import { useAppState } from '@/providers/AppStateProvider';
import TimerDisplay from './TimerDisplay';
import TimerControls from './TimerControls';
import ModeSelector from './ModeSelector';

interface TimerProps {
  onSettingsClick: () => void;
}

export default function Timer({ onSettingsClick }: TimerProps) {
  const { state } = useAppState();
  const { nextMode, previousMode } = useTimerMode();
  const [volume, setVolume] = useState(50);
  
  const { isRunning, formattedTime, handlePlayPause, handleReset } = useTimer({
    onComplete: () => nextMode(true),
    volume
  });

  const { isReady, loadSound, playSound, pauseSound, setVolume: setYouTubeVolume } = useYouTubePlayer();

  // Load appropriate sound when mode changes
  useEffect(() => {
    if (isReady) {
      const soundId = state.currentMode === 'focus' ? state.focusSound : state.breakSound;
      loadSound(soundId);
    }
  }, [state.currentMode, state.focusSound, state.breakSound, isReady, loadSound]);

  // Handle sound playback with timer state
  useEffect(() => {
    if (isReady) {
      if (isRunning) {
        playSound();
      } else {
        pauseSound();
      }
    }
  }, [isRunning, isReady, playSound, pauseSound]);

  return (
    <div className="relative">
      <ModeSelector 
        currentMode={state.currentMode}
        onPrevious={previousMode}
        onNext={() => nextMode(false)}
      />
      <TimerDisplay 
        formattedTime={formattedTime}
        isRunning={isRunning}
        currentMode={state.currentMode}
      />
      <TimerControls 
        isRunning={isRunning}
        onPlayPause={handlePlayPause}
        onReset={handleReset}
        onSettingsClick={onSettingsClick}
        onVolumeChange={(value) => {
          setVolume(value);
          setYouTubeVolume(value);
        }}
      />
    </div>
  );
}