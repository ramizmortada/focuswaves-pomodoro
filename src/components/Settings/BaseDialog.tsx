import { useRef, useEffect } from 'react';

interface BaseDialogProps {
  isOpen: boolean;
  onClose: () => void;
  children: React.ReactNode;
}

export function BaseDialog({ isOpen, onClose, children }: BaseDialogProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    if (isOpen) {
      dialogRef.current?.showModal();
    } else {
      dialogRef.current?.close();
    }
  }, [isOpen]);

  return (
    <dialog
      ref={dialogRef}
      className="backdrop:bg-black/50 p-4 rounded-lg shadow-lg max-w-md w-[360px] fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 m-0"
      onClose={onClose}
    >
      {children}
    </dialog>
  );
}