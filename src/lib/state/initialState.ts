import { AppState } from '../types/appState';
import { DEFAULT_SETTINGS, SOUND_OPTIONS } from '../constants';

export const initialState: AppState = {
  currentMode: 'focus',
  focusTime: DEFAULT_SETTINGS.focusTime,
  shortBreakTime: DEFAULT_SETTINGS.shortBreakTime,
  longBreakTime: DEFAULT_SETTINGS.longBreakTime,
  longBreakInterval: DEFAULT_SETTINGS.longBreakInterval,
  sessionCount: 1,
  dailyFocusCount: 0,
  soundEnabled: true,
  volume: 50,
  focusSound: DEFAULT_SETTINGS.focusSound,
  breakSound: DEFAULT_SETTINGS.breakSound,
  soundList: SOUND_OPTIONS,
  timerStates: {
    focus: { isRunning: false, remaining: DEFAULT_SETTINGS.focusTime * 60000, duration: DEFAULT_SETTINGS.focusTime * 60000 },
    shortBreak: { isRunning: false, remaining: DEFAULT_SETTINGS.shortBreakTime * 60000, duration: DEFAULT_SETTINGS.shortBreakTime * 60000 },
    longBreak: { isRunning: false, remaining: DEFAULT_SETTINGS.longBreakTime * 60000, duration: DEFAULT_SETTINGS.longBreakTime * 60000 }
  }
};