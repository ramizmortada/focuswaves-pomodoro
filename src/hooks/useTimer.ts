import { useEffect, useRef, useCallback } from 'react';
import { useAppState } from '@/providers/AppStateProvider';
import { useSoundEffects } from '@/hooks/useSoundEffects';

interface UseTimerProps {
  onComplete?: () => void;
  volume?: number;
}

export function useTimer({ onComplete, volume = 50 }: UseTimerProps) {
  const { state, dispatch } = useAppState();
  const { playPianoNote } = useSoundEffects();
  const intervalRef = useRef<NodeJS.Timeout | null>(null);
  const startTimeRef = useRef<number>(0);

  const currentTimer = state.timerStates[state.currentMode];
  const isRunning = currentTimer.isRunning;
  const remaining = currentTimer.remaining;

  const setCustomDuration = useCallback((minutes: number) => {
    const duration = minutes * 60000;
    dispatch({
      type: 'UPDATE_TIMER_STATE',
      payload: {
        mode: state.currentMode,
        updates: {
          remaining: duration,
          duration,
          isRunning: false
        }
      }
    });
  }, [dispatch, state.currentMode]);

  const tick = useCallback(() => {
    if (!startTimeRef.current) return;

    const now = Date.now();
    const elapsed = now - startTimeRef.current;
    const newRemaining = Math.max(0, currentTimer.remaining - elapsed);

    dispatch({
      type: 'UPDATE_TIMER_STATE',
      payload: {
        mode: state.currentMode,
        updates: { remaining: newRemaining }
      }
    });

    if (newRemaining === 0) {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
        intervalRef.current = null;
      }
      playPianoNote('C4', volume);
      onComplete?.();
    }
  }, [currentTimer.remaining, dispatch, onComplete, playPianoNote, state.currentMode, volume]);

  const handlePlayPause = useCallback(() => {
    if (isRunning) {
      // Pause
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
        intervalRef.current = null;
      }
      startTimeRef.current = 0;
    } else {
      // Start
      startTimeRef.current = Date.now();
      intervalRef.current = setInterval(tick, 100);
    }

    dispatch({
      type: 'UPDATE_TIMER_STATE',
      payload: {
        mode: state.currentMode,
        updates: { isRunning: !isRunning }
      }
    });
  }, [dispatch, isRunning, state.currentMode, tick]);

  const handleReset = useCallback(() => {
    if (intervalRef.current) {
      clearInterval(intervalRef.current);
      intervalRef.current = null;
    }
    
    // Reset session count
    dispatch({ type: 'RESET_SESSION_COUNT' });
    
    // Switch to focus mode and reset its timer
    const focusDuration = state.focusTime * 60000;
    startTimeRef.current = 0;
    
    // Update all timer states and switch to focus mode
    dispatch({
      type: 'SWITCH_MODE',
      payload: {
        mode: 'focus',
        autoPlay: false,
        duration: focusDuration,
        sessionCount: 1,
        updates: {
          focus: {
            remaining: focusDuration,
            duration: focusDuration,
            isRunning: false
          },
          shortBreak: {
            remaining: state.shortBreakTime * 60000,
            duration: state.shortBreakTime * 60000,
            isRunning: false
          },
          longBreak: {
            remaining: state.longBreakTime * 60000,
            duration: state.longBreakTime * 60000,
            isRunning: false
          }
        }
      }
    });
  }, [dispatch, state.focusTime, state.shortBreakTime, state.longBreakTime]);

  // Start/stop interval based on isRunning state
  useEffect(() => {
    if (isRunning && !intervalRef.current) {
      startTimeRef.current = Date.now();
      intervalRef.current = setInterval(tick, 100);
    } else if (!isRunning && intervalRef.current) {
      clearInterval(intervalRef.current);
      intervalRef.current = null;
      startTimeRef.current = 0;
    }

    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
        intervalRef.current = null;
      }
    };
  }, [isRunning, tick]);

  const minutes = Math.floor(remaining / 60000);
  const seconds = Math.floor((remaining % 60000) / 1000);
  const formattedTime = `${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`;

  return {
    isRunning,
    remaining,
    formattedTime,
    handlePlayPause,
    handleReset,
    setCustomDuration
  };
}