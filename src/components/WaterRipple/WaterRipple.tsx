'use client'

interface WaterRippleProps {
  isActive: boolean;
  mode: 'focus' | 'shortBreak' | 'longBreak';
}

export function WaterRipple({ isActive, mode }: WaterRippleProps) {
  const ripples = Array.from({ length: 5 }, (_, i) => i * 1.6);
  
  return (
    <div 
      className={`fixed inset-0 transition-opacity duration-500 ${
        isActive ? 'opacity-100' : 'opacity-0'
      }`}
      style={{
        backgroundColor: mode === 'focus' 
          ? 'var(--focus-bg)' 
          : mode === 'shortBreak' 
          ? 'var(--break-bg)' 
          : 'var(--long-break-bg)'
      }}
    >
      {ripples.map((delay) => (
        <div
          key={delay}
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 border-2 border-white/70 rounded-full"
          style={{
            animation: `ripple 8s cubic-bezier(0, 0.2, 0.8, 1) infinite`,
            animationDelay: `${delay}s`,
          }}
        />
      ))}
    </div>
  )
}