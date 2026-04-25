import { useAppState } from '@/providers/AppStateProvider';

interface TimeSetting {
  id: keyof TimerSettings;
  label: string;
  min: number;
  max: number;
  isTimer: boolean;
}

interface TimerSettings {
  focusTime: number;
  shortBreakTime: number;
  longBreakTime: number;
  longBreakInterval: number;
}

const timeSettings: TimeSetting[] = [
  { id: 'focusTime', label: 'Focus Time', min: 1, max: 60, isTimer: true },
  { id: 'shortBreakTime', label: 'Short Break', min: 1, max: 30, isTimer: true },
  { id: 'longBreakTime', label: 'Long Break', min: 1, max: 60, isTimer: true },
  { id: 'longBreakInterval', label: 'Long Break Interval', min: 1, max: 10, isTimer: false }
];

export function TimeSettings() {
  const { state, dispatch } = useAppState();

  const handleTimeChange = (setting: keyof TimerSettings, value: string) => {
    const numValue = parseInt(value);
    if (!isNaN(numValue)) {
      dispatch({
        type: 'UPDATE_SETTINGS',
        payload: {
          [setting]: numValue
        }
      });
    }
  };

  return (
    <div className="flex flex-col gap-3">
      {timeSettings.map(({ id, label, min, max, isTimer }) => (
        <div 
          key={id} 
          className="grid grid-cols-2 gap-3"
        >
          <label 
            htmlFor={id} 
            className="text-xs text-left"
          >
            {label} {isTimer ? '(minutes)' : ''}
          </label>
          <input 
            type="number" 
            id={id}
            min={min}
            max={max}
            value={state[id]}
            onChange={(e) => handleTimeChange(id, e.target.value)}
            className="w-full px-2 h-7 text-sm border border-gray-200 rounded"
          />
        </div>
      ))}
    </div>
  );
}