"use client";

import { useAppState } from '@/providers/AppStateProvider';

export default function WaterSurface() {
  const { state } = useAppState();
  const { currentMode, timerStates } = state;
  const isRunning = timerStates[currentMode].isRunning;

  return (
    <div 
      className={`water-surface transition-opacity duration-500 ${isRunning ? 'opacity-100' : 'opacity-0'}`}
      style={{
        backgroundColor: currentMode === 'focus' 
          ? 'var(--focus-bg)' 
          : currentMode === 'shortBreak' 
          ? 'var(--break-bg)' 
          : 'var(--long-break-bg)'
      }}
    >
      {[0, 1.6, 3.2, 4.8, 6.4].map((delay) => (
        <div 
          key={delay}
          className="ripple" 
          style={{ animationDelay: `${delay}s` }}
        />
      ))}
    </div>
  );
}