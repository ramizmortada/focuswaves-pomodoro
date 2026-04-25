import { BaseDialog } from './BaseDialog';

interface DeleteConfirmationDialogProps {
  isOpen: boolean;
  onClose: () => void;
  onConfirm: () => void;
  soundName: string;
}

export function DeleteConfirmationDialog({ isOpen, onClose, onConfirm, soundName }: DeleteConfirmationDialogProps) {
  return (
    <BaseDialog isOpen={isOpen} onClose={onClose}>
      <div className="flex flex-col gap-4">
        <h2 className="text-lg font-semibold">Delete Sound</h2>
        <p>Are you sure you want to delete &quot;{soundName}&quot;? This can&apos;t be undone.</p>
        
        <div className="grid grid-cols-2 gap-3">
          <button
            onClick={onClose}
            className="px-4 py-2 text-sm rounded border border-[#1FAD9D] text-[#1FAD9D] hover:bg-[#1E3A8A] hover:text-white hover:border-[#1E3A8A]"
          >
            Cancel
          </button>
          <button
            onClick={onConfirm}
            className="px-4 py-2 text-sm rounded bg-red-500 text-white hover:bg-red-600"
          >
            Delete
          </button>
        </div>
      </div>
    </BaseDialog>
  );
}