import { useEffect, useMemo } from 'react';
import { Sound } from '@/lib/types';
import { SOUND_OPTIONS } from '@/lib/constants';
import { useAppState } from '@/providers/AppStateProvider';

export function useCustomSounds() {
  const { state, dispatch } = useAppState();

  useEffect(() => {
    const loadSounds = () => {
      const stored = localStorage.getItem('customSounds');
      if (stored) {
        const sounds: Sound[] = JSON.parse(stored);
        sounds.forEach(sound => {
          dispatch({
            type: 'ADD_CUSTOM_SOUND',
            payload: sound
          });
        });
      }
    };

    loadSounds();
  }, [dispatch]);

  const addCustomSound = (sound: Sound) => {
    dispatch({
      type: 'ADD_CUSTOM_SOUND',
      payload: sound
    });
    
    const customSounds = state.soundList.filter(s => !SOUND_OPTIONS.some(ds => ds.id === s.id));
    localStorage.setItem('customSounds', JSON.stringify([...customSounds, sound]));
  };

  const removeSound = (id: string) => {
    dispatch({
      type: 'DELETE_CUSTOM_SOUND',
      payload: id
    });

    // Only update localStorage if it's a custom sound
    if (!SOUND_OPTIONS.some(s => s.id === id)) {
      const customSounds = state.soundList.filter(s => 
        !SOUND_OPTIONS.some(ds => ds.id === s.id) && s.id !== id
      );
      localStorage.setItem('customSounds', JSON.stringify(customSounds));
    }
  };

  const customSounds = useMemo(() => {
    return state.soundList;
  }, [state.soundList]);

  return {
    customSounds,
    addCustomSound,
    removeSound
  };
}