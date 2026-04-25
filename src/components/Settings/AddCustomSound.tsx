import { useState } from 'react';
import { useCustomSounds } from '@/hooks/useCustomSounds';
import { SOUND_OPTIONS } from '@/lib/constants';
import { BaseDialog } from './BaseDialog';

interface ErrorDialogProps {
  isOpen: boolean;
  onClose: () => void;
  message: string;
}

function ErrorDialog({ isOpen, onClose, message }: ErrorDialogProps) {
  return (
    <BaseDialog isOpen={isOpen} onClose={onClose}>
      <div className="flex flex-col gap-4">
        <h2 className="text-lg font-semibold">Error</h2>
        <p>{message}</p>
        
        <div className="flex justify-end">
          <button
            onClick={onClose}
            className="px-4 py-2 text-sm rounded border hover:bg-gray-100"
          >
            OK
          </button>
        </div>
      </div>
    </BaseDialog>
  );
}

export function AddCustomSound() {
  const { addCustomSound, customSounds } = useCustomSounds();
  const [dialogOpen, setDialogOpen] = useState(false);
  const [errorDialogOpen, setErrorDialogOpen] = useState(false);
  const [newSoundUrl, setNewSoundUrl] = useState('');
  const [newSoundName, setNewSoundName] = useState('');
  const [errorMessage, setErrorMessage] = useState('');
  const [isValidating, setIsValidating] = useState(false);

  const extractYouTubeId = (url: string) => {
    if (url.length === 11) return url;
    const patterns = [
      /(?:youtube\.com\/(?:[^\/]+\/.+\/|(?:v|e(?:mbed)?)\/|.*[?&]v=)|youtu\.be\/)([^"&?\/\s]{11})/i,
      /youtube\.com\/(?:live\/|watch\?v=)([^"&?\/\s]{11})/i,
      /youtube\.com\/channel\/([^"&?\/\s]+)\/live/i
    ];

    for (const pattern of patterns) {
      const match = url.match(pattern);
      if (match) return match[1];
    }
    
    return null;
  };

  const validateYouTubeUrl = async (url: string) => {
    setIsValidating(true);
    const videoId = extractYouTubeId(url);
    
    if (!videoId) {
      setErrorMessage('Invalid YouTube URL or ID');
      setErrorDialogOpen(true);
      setIsValidating(false);
      return false;
    }

    try {
      await fetch(`https://www.youtube.com/oembed?url=https://www.youtube.com/watch?v=${videoId}&format=json`);
      setIsValidating(false);
      return true;
    } catch {
      setErrorMessage('Unable to validate YouTube video. Please check the URL and try again.');
      setErrorDialogOpen(true);
      setIsValidating(false);
      return false;
    }
  };

  const handleAddSound = async () => {
    if (!newSoundUrl || !newSoundName) return;
    
    const isValid = await validateYouTubeUrl(newSoundUrl);
    if (!isValid) return;
    
    const videoId = extractYouTubeId(newSoundUrl);
    if (!videoId) return;

    if (SOUND_OPTIONS.some(sound => sound.id === videoId)) {
      setErrorMessage('This sound already exists in the default sounds list.');
      setErrorDialogOpen(true);
      return;
    }

    if (customSounds.some(sound => sound.id === videoId)) {
      setErrorMessage('This sound has already been added to your custom sounds.');
      setErrorDialogOpen(true);
      return;
    }

    addCustomSound({
      id: videoId,
      name: newSoundName
    });
    
    setNewSoundUrl('');
    setNewSoundName('');
    setDialogOpen(false);
  };

  return (
    <>
      <button 
        onClick={() => setDialogOpen(true)}
        className="w-full bg-[#1FAD9D] text-white py-1.5 text-sm rounded hover:bg-[#1E3A8A] transition-colors"
      >
        Add New Sound
      </button>

      <BaseDialog isOpen={dialogOpen} onClose={() => setDialogOpen(false)}>
        <div className="flex flex-col gap-4">
          <h2 className="text-lg font-semibold">Add New Sound</h2>
          
          <div className="space-y-2">
            <input 
              type="text"
              value={newSoundUrl}
              onChange={(e) => setNewSoundUrl(e.target.value)}
              placeholder="YouTube URL or ID"
              className="w-full px-2 h-7 text-sm border border-gray-200 rounded"
            />
            <input 
              type="text"
              value={newSoundName}
              onChange={(e) => setNewSoundName(e.target.value)}
              placeholder="Sound Name"
              className="w-full px-2 h-7 text-sm border border-gray-200 rounded"
            />
          </div>

          <div className="grid grid-cols-2 gap-3 mt-4">
            <button
              onClick={() => setDialogOpen(false)}
              className="w-full px-4 py-2 text-sm rounded border border-[#1FAD9D] text-[#1FAD9D] hover:bg-[#1E3A8A] hover:text-white hover:border-[#1E3A8A]"
            >
              Cancel
            </button>
            <button
              onClick={handleAddSound}
              disabled={isValidating}
              className={`w-full px-4 py-2 text-sm rounded ${
                isValidating 
                  ? 'bg-gray-400 cursor-not-allowed' 
                  : 'bg-[#1FAD9D] hover:bg-[#1E3A8A]'
              } text-white`}
            >
              {isValidating ? 'Validating...' : 'Add Sound'}
            </button>
          </div>
        </div>
      </BaseDialog>

      <ErrorDialog
        isOpen={errorDialogOpen}
        onClose={() => setErrorDialogOpen(false)}
        message={errorMessage}
      />
    </>
  );
}