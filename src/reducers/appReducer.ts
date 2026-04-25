import { AppState, Mode, TimerState } from '@/lib/types';

type AppAction = 
  | { type: 'UPDATE_TIMER_STATE'; payload: { mode: Mode; updates: Partial<TimerState> } }
  | { type: 'UPDATE_SETTINGS'; payload: Partial<AppState> }
  | { 
      type: 'SWITCH_MODE'; 
      payload: { 
        mode: Mode; 
        autoPlay: boolean; 
        duration: number; 
        sessionCount: number;
        updates: Record<Mode, Partial<TimerState>>;
      } 
    }
  | { type: 'INCREMENT_SESSION' };

export function appReducer(state: AppState, action: AppAction): AppState {
  switch (action.type) {
    case 'UPDATE_TIMER_STATE':
      return {
        ...state,
        timerStates: {
          ...state.timerStates,
          [action.payload.mode]: {
            ...state.timerStates[action.payload.mode],
            ...action.payload.updates
          }
        }
      };

    case 'UPDATE_SETTINGS':
      return {
        ...state,
        ...action.payload
      };

    case 'SWITCH_MODE':
      return {
        ...state,
        currentMode: action.payload.mode,
        sessionCount: action.payload.sessionCount,
        timerStates: {
          ...state.timerStates,
          ...Object.entries(action.payload.updates).reduce((acc, [mode, updates]) => ({
            ...acc,
            [mode]: {
              ...state.timerStates[mode as Mode],
              ...updates
            }
          }), {})
        }
      };

    case 'INCREMENT_SESSION':
      return {
        ...state,
        sessionCount: state.sessionCount + 1
      };

    default:
      return state;
  }
}