import { Heart } from 'lucide-react';
import { useAppState } from '@/providers/AppStateProvider';

export function Footer() {
  const { state } = useAppState();
  const textColorClass = state.currentMode === 'longBreak' ? 'text-black/80 hover:text-black' : 'text-white/80 hover:text-white';

  return (
    <div className="flex justify-between items-center w-full max-w-[400px] px-6 mt-4">
      <a
        href="https://linkraft.me/ramiz"
        target="_blank"
        rel="noopener noreferrer"
        className={`text-xs ${textColorClass} transition-colors`}
      >
        Created by Ramiz
      </a>
      <a
        href="https://paypal.me/RMortada"
        target="_blank"
        rel="noopener noreferrer"
        className={`text-xs ${textColorClass} transition-colors flex items-center gap-1`}
      >
        <Heart className={`w-3 h-3 ${state.currentMode === 'longBreak' ? 'stroke-black' : 'stroke-white'} stroke-[3]`} /> Support
      </a>
    </div>
  );
}