"use client";

import { useYouTubePlayer } from '@/hooks/useYouTubePlayer';

export function Controls() {
  const { isPlaying, playSound, pauseSound } = useYouTubePlayer();

  return (
    <div className="controls">
      <div className="control-buttons">
        <button 
          id="playPause" 
          className="control-button" 
          aria-label="Play or pause timer"
          onClick={() => isPlaying ? pauseSound() : playSound()}
        >
          <i className={`fas fa-${isPlaying ? 'pause' : 'play'}`}></i>
        </button>
        <button id="reset" className="control-button" aria-label="Reset timer">
          <i className="fas fa-redo"></i>
        </button>
        <button id="settings" className="control-button" aria-label="Settings">
          <i className="fas fa-cog"></i>
        </button>
      </div>
      <input 
        type="range" 
        id="volumeControl" 
        min="0" 
        max="100" 
        step="1" 
        defaultValue="50" 
        aria-label="Volume control" 
      />
    </div>
  );
}