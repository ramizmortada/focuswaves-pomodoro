import { BaseDialog } from './BaseDialog';

interface ResetConfirmationDialogProps {
  isOpen: boolean;
  onClose: () => void;
  onConfirm: () => void;
}

export function ResetConfirmationDialog({ isOpen, onClose, onConfirm }: ResetConfirmationDialogProps) {
  return (
    <BaseDialog isOpen={isOpen} onClose={onClose}>
      <div className="flex flex-col gap-4">
        <h2 className="text-lg font-semibold">Reset Settings</h2>
        <p className="text-sm text-gray-600">Are you sure you want to reset all settings to default values?</p>
        
        <div className="grid grid-cols-2 gap-3">
          <button
            onClick={onClose}
            className="w-full px-4 py-2 text-sm rounded border border-[#1FAD9D] text-[#1FAD9D] hover:bg-[#1E3A8A] hover:text-white hover:border-[#1E3A8A]"
          >
            Cancel
          </button>
          <button
            onClick={() => {
              onConfirm();
              onClose();
            }}
            className="w-full px-4 py-2 text-sm rounded bg-[#1FAD9D] text-white hover:bg-[#1E3A8A]"
          >
            Reset
          </button>
        </div>
      </div>
    </BaseDialog>
  );
}