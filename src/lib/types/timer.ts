export type Mode = 'focus' | 'shortBreak' | 'longBreak';

export interface TimerState {
  isRunning: boolean;
  remaining: number;
  duration: number;
}

export type TimerSettingKey = `${Mode}Time` | 'longBreakInterval';