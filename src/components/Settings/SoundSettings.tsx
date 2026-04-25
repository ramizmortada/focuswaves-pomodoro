import { useState } from 'react';
import { useAppState } from '@/providers/AppStateProvider';
import { useCustomSounds } from '@/hooks/useCustomSounds';
import { SoundDialog } from './SoundDialog';
import { AppState } from '@/lib/types/appState';

export function SoundSettings() {
  const { state, dispatch } = useAppState();
  const { customSounds } = useCustomSounds();
  const [dialogOpen, setDialogOpen] = useState(false);
  const [currentSetting, setCurrentSetting] = useState<'focusSound' | 'breakSound' | null>(null);

  const handleOpenDialog = (setting: 'focusSound' | 'breakSound') => {
    setCurrentSetting(setting);
    setDialogOpen(true);
  };

  const handleSoundChange = (setting: keyof Pick<AppState, 'focusSound' | 'breakSound'>, value: string) => {
    dispatch({
      type: 'UPDATE_SETTINGS',
      payload: {
        [setting]: value
      } as Partial<AppState>
    });
  };

  const getCurrentSoundName = (soundId: string) => {
    return customSounds.find(option => option.id === soundId)?.name || 'None';
  };

  return (
    <div className="flex flex-col gap-3">
      <div className="grid grid-cols-2 gap-3">
        <label className="text-xs text-left">Focus Sound</label>
        <button
          onClick={() => handleOpenDialog('focusSound')}
          className="w-full h-7 px-2 text-sm text-left border border-gray-200 rounded bg-gray-50 hover:bg-white transition-all duration-200 outline-none flex justify-between items-center"
        >
          <span className="truncate mr-2">{getCurrentSoundName(state.focusSound)}</span>
          <svg 
            className="w-4 h-4 text-gray-500 flex-shrink-0" 
            fill="none" 
            stroke="currentColor" 
            viewBox="0 0 24 24"
          >
            <path 
              strokeLinecap="round" 
              strokeLinejoin="round" 
              strokeWidth={2} 
              d="M19 9l-7 7-7-7" 
            />
          </svg>
        </button>
      </div>
      
      <div className="grid grid-cols-2 gap-3">
        <label className="text-xs text-left">Break Sound</label>
        <button
          onClick={() => handleOpenDialog('breakSound')}
          className="w-full h-7 px-2 text-sm text-left border border-gray-200 rounded bg-gray-50 hover:bg-white transition-all duration-200 outline-none flex justify-between items-center"
        >
          <span className="truncate mr-2">{getCurrentSoundName(state.breakSound)}</span>
          <svg 
            className="w-4 h-4 text-gray-500 flex-shrink-0" 
            fill="none" 
            stroke="currentColor" 
            viewBox="0 0 24 24"
          >
            <path 
              strokeLinecap="round" 
              strokeLinejoin="round" 
              strokeWidth={2} 
              d="M19 9l-7 7-7-7" 
            />
          </svg>
        </button>
      </div>

      <SoundDialog
        isOpen={dialogOpen}
        onClose={() => setDialogOpen(false)}
        onSave={handleSoundChange}
        title={`Choose ${currentSetting === 'focusSound' ? 'Focus' : 'Break'} Sound`}
        sounds={customSounds}
        currentValue={currentSetting === 'focusSound' ? state.focusSound : state.breakSound}
        currentSetting={currentSetting}
      />
    </div>
  );
}