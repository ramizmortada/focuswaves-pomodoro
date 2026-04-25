interface TimerDisplayProps {
  formattedTime: string;
  currentMode: string;
  isRunning: boolean;
}

export default function TimerDisplay({
  formattedTime,
}: TimerDisplayProps) {
  const [minutes, seconds] = formattedTime.split(':');

  return (
    <div 
      className="relative w-[200px] h-[70px] mx-auto my-8 flex items-center justify-center text-[3.5rem] font-bold select-none" 
      role="timer" 
      aria-label="Timer"
    >
      <div className="flex items-center justify-center w-full">
        <div className="w-[85px] text-right">{minutes}</div>
        <div className="w-[30px] text-center">:</div>
        <div className="w-[85px] text-left">{seconds}</div>
      </div>
    </div>
  );
}