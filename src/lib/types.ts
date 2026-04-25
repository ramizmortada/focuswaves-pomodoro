export type Mode = 'focus' | 'shortBreak' | 'longBreak';

export interface Sound {
  id: string;
  name: string;
}

export interface AppState {
  currentMode: Mode;
  focusTime: number;
  shortBreakTime: number;
  longBreakTime: number;
  longBreakInterval: number;
  sessionCount: number;
  soundEnabled: boolean;
  volume: number;
  focusSound: string;
  breakSound: string;
  soundList: Array<{ id: string; name: string }>;
  timerStates: {
    focus: TimerState;
    shortBreak: TimerState;
    longBreak: TimerState;
  };
}

export interface TimerState {
  isRunning: boolean;
  remaining: number;
  duration: number;
}