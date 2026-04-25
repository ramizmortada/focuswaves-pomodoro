import { AppState, Action } from '../types/appState';
import { initialState } from './initialState';
import { SOUND_OPTIONS, DEFAULT_SETTINGS } from '../constants';

export function appReducer(state: AppState, action: Action): AppState {
  switch (action.type) {
    case 'SWITCH_MODE':
      // Increment daily focus count when completing a focus session
      const shouldIncrementDaily = state.currentMode === 'focus' && 
        action.payload.mode !== 'focus' && 
        !state.timerStates.focus.isRunning;
      
      return {
        ...state,
        currentMode: action.payload.mode,
        sessionCount: action.payload.sessionCount,
        dailyFocusCount: shouldIncrementDaily ? state.dailyFocusCount + 1 : state.dailyFocusCount,
        timerStates: {
          ...state.timerStates,
          [action.payload.mode]: {
            ...state.timerStates[action.payload.mode],
            isRunning: action.payload.autoPlay,
            remaining: action.payload.duration,
            duration: action.payload.duration
          }
        }
      };
    
    case 'UPDATE_SETTINGS':
      return { ...state, ...action.payload };
    
    case 'INCREMENT_SESSION':
      return { ...state, sessionCount: state.sessionCount + 1 };
    
    case 'RESET_SESSION_COUNT':
      return { ...state, sessionCount: 1 };

    case 'RESET_DAILY_COUNT':
      return { ...state, dailyFocusCount: 0 };
    
    case 'SET_VOLUME':
      return { ...state, volume: action.payload };
    
    case 'TOGGLE_SOUND':
      return { ...state, soundEnabled: !state.soundEnabled };
    
    case 'ADD_CUSTOM_SOUND':
      return {
        ...state,
        soundList: [...state.soundList, action.payload]
      };
    
    case 'DELETE_CUSTOM_SOUND': {
      const newSoundList = state.soundList.filter(sound => sound.id !== action.payload);
      return {
        ...state,
        soundList: newSoundList,
        focusSound: state.focusSound === action.payload ? 'none' : state.focusSound,
        breakSound: state.breakSound === action.payload ? 'none' : state.breakSound
      };
    }
    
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
    
    case 'RESET_SETTINGS': {
      if (typeof window !== 'undefined') {
        localStorage.removeItem('pomodoroState');
      }
      return {
        ...initialState,
        soundList: [...SOUND_OPTIONS],
        timerStates: {
          focus: { isRunning: false, remaining: DEFAULT_SETTINGS.focusTime * 60000, duration: DEFAULT_SETTINGS.focusTime * 60000 },
          shortBreak: { isRunning: false, remaining: DEFAULT_SETTINGS.shortBreakTime * 60000, duration: DEFAULT_SETTINGS.shortBreakTime * 60000 },
          longBreak: { isRunning: false, remaining: DEFAULT_SETTINGS.longBreakTime * 60000, duration: DEFAULT_SETTINGS.longBreakTime * 60000 }
        }
      };
    }
    
    default:
      return state;
  }
}