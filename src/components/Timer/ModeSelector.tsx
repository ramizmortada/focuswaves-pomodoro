import { useAppState } from '@/providers/AppStateProvider';
import Image from 'next/image';

interface ModeSelectorProps {
  currentMode: string;
  onPrevious: () => void;
  onNext: () => void;
}

export default function ModeSelector({ currentMode }: ModeSelectorProps) {
  const { state } = useAppState();
  
  const modeLabel = {
    focus: 'Focus Time',
    shortBreak: 'Short Break',
    longBreak: 'Long Break'
  }[currentMode];

  const displayCount = currentMode === 'longBreak' ? 0 : state.sessionCount;

  return (
    <div className="flex flex-col">
      <div className="flex items-center justify-between w-full mb-1">
        <div className="flex items-center gap-2">
          <Image 
            src="/logo.svg" 
            alt="Focus Waves Logo" 
            width={24} 
            height={24}
            className="opacity-80"
          />
          <h1 className="text-lg font-normal">{modeLabel}</h1>
        </div>
        <div className="flex gap-2">
          <div
            className="bg-[#1FAD9D] text-white text-xs px-3 py-1 rounded-full"
            aria-label="Cycle count"
          >
            {`${displayCount}/${state.longBreakInterval}`}
          </div>
          <div
            className="bg-[#1FAD9D] text-white text-xs px-3 py-1 rounded-full min-w-[80px] text-center"
            aria-label="Daily focus sessions"
          >
            {state.dailyFocusCount} today
          </div>
        </div>
      </div>
    </div>
  );
}