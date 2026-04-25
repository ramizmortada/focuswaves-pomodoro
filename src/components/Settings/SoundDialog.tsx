import { useEffect, useRef, useState } from 'react';
import { AppState, Sound } from '@/lib/types';
import { DeleteConfirmationDialog } from './DeleteConfirmationDialog';
import { useCustomSounds } from '@/hooks/useCustomSounds';


interface SoundDialogProps {
  isOpen: boolean;
  onClose: () => void;
  onSave: (setting: keyof Pick<AppState, 'focusSound' | 'breakSound'>, value: string) => void;
  title: string;
  sounds: Sound[];
  currentValue: string;
  currentSetting: keyof Pick<AppState, 'focusSound' | 'breakSound'> | null;
}

export function SoundDialog({ isOpen, onClose, onSave, title, sounds, currentValue, currentSetting }: SoundDialogProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [selectedSound, setSelectedSound] = useState(currentValue);
  const [deleteDialogOpen, setDeleteDialogOpen] = useState(false);
  const [soundToDelete, setSoundToDelete] = useState<Sound | null>(null);
  const { removeSound } = useCustomSounds();

  useEffect(() => {
    if (isOpen) {
      dialogRef.current?.showModal();
    } else {
      dialogRef.current?.close();
    }
  }, [isOpen]);

  const handleDeleteClick = (sound: Sound, e: React.MouseEvent) => {
    e.stopPropagation();
    setSoundToDelete(sound);
    setDeleteDialogOpen(true);
  };

  const handleDeleteConfirm = () => {
    if (soundToDelete && currentSetting) {
      removeSound(soundToDelete.id);
      if (selectedSound === soundToDelete.id) {
        setSelectedSound('none');
        onSave(currentSetting, 'none');
      }
      setDeleteDialogOpen(false);
    }
  };

  return (
    <>
      <dialog
        ref={dialogRef}
        className="backdrop:bg-black/50 p-4 rounded-lg shadow-lg max-w-md w-[360px]"
        onClose={onClose}
      >
        <div className="flex flex-col gap-2">
          <h2 className="text-lg font-semibold">{title}</h2>
          
          <div className="flex flex-col gap-1 max-h-[300px] overflow-y-auto">
            {sounds.map((sound) => (
              <div
                key={sound.id}
                className={`flex items-center justify-between py-1 px-2 rounded hover:bg-gray-100 transition-colors ${
                  selectedSound === sound.id ? 'bg-gray-100' : ''
                }`}
              >
                <button
                  onClick={() => setSelectedSound(sound.id)}
                  className="flex-grow text-left text-sm"
                >
                  {sound.name}
                </button>
                {sound.id !== 'none' && (
                  <button
                    onClick={(e) => handleDeleteClick(sound, e)}
                    className="ml-2 text-red-500 hover:text-red-600"
                    aria-label={`Delete ${sound.name}`}
                  >
                    <i className="fas fa-trash-alt text-xs"></i>
                  </button>
                )}
              </div>
            ))}
          </div>

          <div className="grid grid-cols-2 gap-3 mt-4">
            <button
              onClick={onClose}
              className="w-full px-4 py-2 text-sm rounded border border-[#1FAD9D] text-[#1FAD9D] hover:bg-[#1E3A8A] hover:text-white hover:border-[#1E3A8A]"
            >
              Cancel
            </button>
            <button
              onClick={() => {
                if (currentSetting) {
                  onSave(currentSetting, selectedSound);
                }
                onClose();
              }}
              className="w-full px-4 py-2 text-sm rounded bg-[#1FAD9D] text-white hover:bg-[#1E3A8A]"
            >
              Save
            </button>
          </div>
        </div>
      </dialog>

      <DeleteConfirmationDialog
        isOpen={deleteDialogOpen}
        onClose={() => setDeleteDialogOpen(false)}
        onConfirm={handleDeleteConfirm}
        soundName={soundToDelete?.name || ''}
      />
    </>
  );
}