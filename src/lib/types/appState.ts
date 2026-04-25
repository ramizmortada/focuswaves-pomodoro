import { Mode } from './modes';

export interface TimerState {
  isRunning: boolean;
  remaining: number;
  duration: number;
}

export interface AppState extends Record<`${Mode}Time`, number> {
  currentMode: Mode;
  focusTime: number;
  shortBreakTime: number;
  longBreakTime: number;
  longBreakInterval: number;
  sessionCount: number;
  dailyFocusCount: number;
  soundEnabled: boolean;
  volume: number;
  focusSound: string;
  breakSound: string;
  soundList: Array<{ id: string; name: string; }>;
  timerStates: Record<Mode, TimerState>;
}

export type Action =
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
  | { type: 'INCREMENT_SESSION' }
  | { type: 'SET_VOLUME'; payload: number }
  | { type: 'TOGGLE_SOUND' }
  | { type: 'ADD_CUSTOM_SOUND'; payload: { id: string; name: string } }
  | { type: 'DELETE_CUSTOM_SOUND'; payload: string }
  | { type: 'RESET_SETTINGS' }
  | { type: 'RESET_SESSION_COUNT' }
  | { type: 'RESET_DAILY_COUNT' };