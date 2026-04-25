export const MODES = ['focus', 'shortBreak', 'longBreak'] as const;

export const DEFAULT_SETTINGS = {
  focusTime: 30,
  shortBreakTime: 5,
  longBreakTime: 20,
  longBreakInterval: 3,
  focusSound: 'xNN7iTA57jM', // Forest Sounds
  breakSound: 'qo0s7b2jJPc', // Deep Ocean
} as const;

export const DEFAULT_SOUNDS = [
  { id: 'none', name: 'None' },
  { id: 'xNN7iTA57jM', name: 'Forest Sounds' },
  { id: 'qo0s7b2jJPc', name: 'Deep Ocean' },
  { id: 'q76bMs-NwRk', name: 'Gentle Night Rain' },
  { id: 'rET3lp6kk2E', name: 'Ocean Waves' },
  { id: 'g1w3IT5WnYw', name: 'Night Ambient Sounds' },
  { id: 'sGkh1W5cbH4', name: 'Storm Ambience' },
  { id: 'sF80I-TQiW0', name: 'Lofi Rain Playlist' }
] as const;

export const SOUND_OPTIONS = [
  { id: 'none', name: 'None' },
  { id: 'xNN7iTA57jM', name: 'Forest Sounds' },
  { id: 'qo0s7b2jJPc', name: 'Deep Ocean' },
  { id: 'q76bMs-NwRk', name: 'Gentle Night Rain' },
  { id: 'rET3lp6kk2E', name: 'Ocean Waves' },
  { id: 'g1w3IT5WnYw', name: 'Night Ambient Sounds' },
  { id: 'sGkh1W5cbH4', name: 'Storm Ambience' },
  { id: 'sF80I-TQiW0', name: 'Lofi Rain Playlist' }
];