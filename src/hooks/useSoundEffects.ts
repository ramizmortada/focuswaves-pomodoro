import { useCallback } from 'react';

interface WebKitAudioContext extends AudioContext {
  webkitAudioContext: typeof AudioContext;
}

export function useSoundEffects() {
  const playPianoNote = useCallback((note: string, volume: number = 50) => {
    const audioContext = new (window.AudioContext || (window as unknown as WebKitAudioContext).webkitAudioContext)();
    const oscillator = audioContext.createOscillator();
    const gainNode = audioContext.createGain();
    
    // Note frequencies
    const frequencies: Record<string, number> = {
      'C4': 261.63,
      'D4': 293.66,
      'E4': 329.63,
      'F4': 349.23,
      'G4': 392.00,
      'A4': 440.00,
      'B4': 493.88
    };

    oscillator.type = 'sine';
    oscillator.frequency.value = frequencies[note] || frequencies['C4'];
    
    // Apply exponential scaling to volume for more natural volume control
    // This makes lower volumes much quieter
    const normalizedVolume = Math.pow(volume / 100, 2) * 0.15;
    
    gainNode.gain.setValueAtTime(normalizedVolume, audioContext.currentTime);
    gainNode.gain.exponentialRampToValueAtTime(normalizedVolume * 0.01, audioContext.currentTime + 1);
    
    oscillator.connect(gainNode);
    gainNode.connect(audioContext.destination);
    
    oscillator.start();
    oscillator.stop(audioContext.currentTime + 1);
    
    setTimeout(() => {
      audioContext.close();
    }, 1000);
  }, []);

  return { playPianoNote };
}