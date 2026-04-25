interface TimerControlsProps {
    isRunning: boolean;
    onPlayPause: () => void;
    onReset: () => void;
    onSettingsClick: () => void;
    onVolumeChange: (volume: number) => void;
  }
  
  import { Slider } from "@/components/ui/slider";
  
  export default function TimerControls({
    isRunning,
    onPlayPause,
    onReset,
    onSettingsClick,
    onVolumeChange
  }: TimerControlsProps) {
    const handleVolumeChange = (value: number[]) => {
      onVolumeChange(value[0]);
    };

    return (
      <div className="grid grid-cols-2 gap-3 items-center h-8 mt-2">
        <div className="flex -ml-2.5">
          <button 
            onClick={onPlayPause}
            className="w-10 h-8 flex justify-center items-center bg-transparent border-none text-[#1FAD9D] text-xl cursor-pointer transition-colors hover:text-[#1E3A8A]" 
            aria-label="Play or pause timer"
          >
            <i className={`fas fa-${isRunning ? 'pause' : 'play'}`}></i>
          </button>
          <button 
            onClick={onReset}
            className="w-10 h-8 flex justify-center items-center bg-transparent border-none text-[#1FAD9D] text-xl cursor-pointer transition-colors hover:text-[#1E3A8A]" 
            aria-label="Reset timer"
          >
            <i className="fas fa-redo"></i>
          </button>
          <button 
            onClick={onSettingsClick}
            className="w-10 h-8 flex justify-center items-center bg-transparent border-none text-[#1FAD9D] text-xl cursor-pointer transition-colors hover:text-[#1E3A8A]" 
            aria-label="Settings"
          >
            <i className="fas fa-cog"></i>
          </button>
        </div>

        <div className="w-full">
          <style jsx global>{`
            .volume-slider .radix-slider-track {
              background: rgba(0, 0, 0, 0.1);
            }
            
            .volume-slider .radix-slider-range {
              background: var(--break-bg);
            }
            
            .volume-slider .radix-slider-thumb {
              background: var(--break-bg);
              border: 2px solid white;
              width: 18px;
              height: 18px;
              box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1);
            }
            
            .volume-slider .radix-slider-thumb:hover {
              background: var(--break-bg);
            }
          `}</style>
          <div className="flex items-center h-8">
            <Slider
              defaultValue={[50]}
              max={100}
              step={1}
              className="volume-slider"
              onValueChange={handleVolumeChange}
              aria-label="Volume control"
            />
          </div>
        </div>
      </div>
    );
  }