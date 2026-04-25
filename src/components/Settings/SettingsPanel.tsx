"use client";

import { useAppState } from '@/providers/AppStateProvider';
import { TimeSettings } from './TimeSettings';
import { SoundSettings } from './SoundSettings';
import { AddCustomSound } from './AddCustomSound';
import { useState } from 'react';
import { useTimer } from '@/hooks/useTimer';
import { ResetConfirmationDialog } from './ResetConfirmationDialog';

export default function SettingsPanel() {
  const { state, dispatch } = useAppState();
  const [isSaved, setIsSaved] = useState(false);
  const [resetDialogOpen, setResetDialogOpen] = useState(false);
  const { setCustomDuration } = useTimer({});

  const handleSaveSettings = () => {
    try {
      localStorage.setItem('pomodoroState', JSON.stringify(state));
      
      const currentDuration = state[`${state.currentMode}Time`];
      setCustomDuration(currentDuration);
      
      setIsSaved(true);
      setTimeout(() => setIsSaved(false), 2000);
      
    } catch (error) {
      console.error('Error saving to local storage:', error);
    }
  };

  const handleClearStorage = () => {
    try {
      localStorage.removeItem('customSounds');
      dispatch({ type: 'RESET_SETTINGS' });
    } catch (error) {
      console.error('Error clearing local storage:', error);
    }
  };

  return (
    <div className="settings-panel space-y-3">
      <TimeSettings />
      <SoundSettings />
      <AddCustomSound />
      <div className="divider w-full h-px bg-[#e0e0e0] my-3"></div>
      <div className="grid grid-cols-2 gap-3">
        <button 
          onClick={() => setResetDialogOpen(true)}
          className="w-full bg-white text-gray-700 py-1.5 text-sm rounded border border-gray-300 transition-colors hover:bg-[#1E3A8A] hover:border-[#1E3A8A] hover:text-white"
          aria-label="Reset settings"
        >
          Reset Settings
        </button>
        <button 
          onClick={handleSaveSettings}
          className="w-full bg-[#1FAD9D] text-white py-1.5 text-sm rounded hover:bg-[#1E3A8A] transition-colors"
          aria-label="Save settings"
        >
          {isSaved ? 'Saved!' : 'Save Settings'}
        </button>
      </div>

      <ResetConfirmationDialog
        isOpen={resetDialogOpen}
        onClose={() => setResetDialogOpen(false)}
        onConfirm={handleClearStorage}
      />
    </div>
  );
}