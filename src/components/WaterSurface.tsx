import { useAppState } from '@/providers/AppStateProvider';

export default function WaterSurface() {
  const { state } = useAppState();
  const { currentMode, timerStates } = state;
  const isRunning = timerStates[currentMode].isRunning;

  return (
    <div 
      className="fixed inset-0 overflow-hidden z-0 transition-opacity duration-500"
      style={{ opacity: isRunning ? 1 : 0 }}
    >
      <div className="ripple" style={{ animationDelay: '0s' }}></div>
      <div className="ripple" style={{ animationDelay: '1.6s' }}></div>
      <div className="ripple" style={{ animationDelay: '3.2s' }}></div>
      <div className="ripple" style={{ animationDelay: '4.8s' }}></div>
      <div className="ripple" style={{ animationDelay: '6.4s' }}></div>
    </div>
  );
}