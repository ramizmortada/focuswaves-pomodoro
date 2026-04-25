import { useAppState } from '@/providers/AppStateProvider';
import { Mode } from '@/lib/types';

export function useTimerMode() {
  const { state, dispatch } = useAppState();

  const shouldTakeLongBreak = (focusCount: number): boolean => {
    // Check if we've completed enough focus sessions for a long break
    return focusCount >= state.longBreakInterval;
  };

  const switchMode = (direction: 'next' | 'prev', autoPlay: boolean = false) => {
    // Initialize with current mode as fallback
    let nextMode: Mode = state.currentMode;
    let nextCount = state.sessionCount;

    // Forward direction
    if (direction === 'next') {
      // Current mode is Focus
      if (state.currentMode === 'focus') {
        // Check if we should take a long break
        if (shouldTakeLongBreak(state.sessionCount)) {
          nextMode = 'longBreak';
        } else {
          nextMode = 'shortBreak';
        }
      }
      // Current mode is Long Break
      else if (state.currentMode === 'longBreak') {
        // Start new cycle with session count 1
        nextMode = 'focus';
        nextCount = 1;
      }
      // Current mode is Short Break
      else if (state.currentMode === 'shortBreak') {
        // Moving to focus, increment the count
        nextMode = 'focus';
        nextCount = state.sessionCount + 1;
      }
    }
    // Backward direction
    else {
      // Going back from Focus
      if (state.currentMode === 'focus') {
        // Keep current count and determine previous break
        if (shouldTakeLongBreak(state.sessionCount)) {
          nextMode = 'longBreak';
        } else {
          nextMode = 'shortBreak';
        }
      }
      // Going back from Long Break
      else if (state.currentMode === 'longBreak') {
        nextMode = 'focus';
        // Return to last focus session
        nextCount = state.longBreakInterval;
      }
      // Going back from Short Break
      else if (state.currentMode === 'shortBreak') {
        nextMode = 'focus';
        // Decrement but ensure minimum of 1
        nextCount = Math.max(1, state.sessionCount - 1);
      }
    }

    // Calculate duration for next mode
    const duration = state[`${nextMode}Time`] * 60000;

    // Stop current timer
    dispatch({
      type: 'UPDATE_TIMER_STATE',
      payload: {
        mode: state.currentMode,
        updates: { 
          isRunning: false,
          remaining: state[`${state.currentMode}Time`] * 60000,
          duration: state[`${state.currentMode}Time`] * 60000
        }
      }
    });

    // Switch to next mode
    dispatch({
      type: 'SWITCH_MODE',
      payload: {
        mode: nextMode,
        autoPlay,
        duration,
        sessionCount: nextCount,
        updates: {
          focus: {
            remaining: nextMode === 'focus' ? duration : state.timerStates.focus.remaining,
            duration: state.focusTime * 60000,
            isRunning: nextMode === 'focus' ? autoPlay : false
          },
          shortBreak: {
            remaining: nextMode === 'shortBreak' ? duration : state.timerStates.shortBreak.remaining,
            duration: state.shortBreakTime * 60000,
            isRunning: nextMode === 'shortBreak' ? autoPlay : false
          },
          longBreak: {
            remaining: nextMode === 'longBreak' ? duration : state.timerStates.longBreak.remaining,
            duration: state.longBreakTime * 60000,
            isRunning: nextMode === 'longBreak' ? autoPlay : false
          }
        }
      }
    });
  };

  const nextMode = (autoPlay: boolean = false) => {
    switchMode('next', autoPlay);
  };

  const previousMode = () => {
    switchMode('prev', false);
  };

  return {
    currentMode: state.currentMode,
    sessionCount: state.sessionCount,
    nextMode,
    previousMode
  };
}