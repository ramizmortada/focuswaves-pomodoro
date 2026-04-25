"use client";

import { useState, useEffect } from 'react';
import WaterSurface from '@/components/WaterSurface/WaterSurface';
import Timer from '@/components/Timer/Timer';
import SettingsPanel from '@/components/Settings/SettingsPanel';
import { useTimerMode } from '@/hooks/useTimerMode';
import { Mode } from '@/lib/types';
import { YouTubePlayer } from '@/components/YouTubePlayer';
import { Footer } from '@/components/Footer';

export default function Home() {
  const [isSettingsOpen, setIsSettingsOpen] = useState(false);
  const { currentMode } = useTimerMode();

  const bgColorClass: Record<Mode, string> = {
    focus: 'bg-[var(--focus-bg)]',
    shortBreak: 'bg-[var(--break-bg)]',
    longBreak: 'bg-[var(--long-break-bg)]'
  } as const;

  useEffect(() => {
    const handleFocus = (e: FocusEvent) => {
      const target = e.target as HTMLElement;
      if (
        (target.tagName === 'INPUT' || target.hasAttribute('contenteditable')) && 
        window.innerWidth <= 480
      ) {
        setTimeout(() => {
          target.scrollIntoView({ behavior: 'smooth', block: 'center' });
        }, 300);
      }
    };

    document.addEventListener('focus', handleFocus, true);
    return () => document.removeEventListener('focus', handleFocus, true);
  }, []);

  return (
    <main 
      className={`fixed inset-0 flex flex-col items-center justify-center p-5 pb-safe pt-safe transition-colors duration-500 overflow-y-auto ${bgColorClass[currentMode]}`}
    >
      <WaterSurface />
      <YouTubePlayer />
      <div className="container bg-white p-6 rounded-xl shadow-lg max-w-[400px] w-full text-center relative z-10">
        <Timer onSettingsClick={() => setIsSettingsOpen(!isSettingsOpen)} />
        <div 
          className="transform transition-all duration-300 ease-in-out overflow-hidden"
          style={{
            maxHeight: isSettingsOpen ? '1000px' : '0',
            opacity: isSettingsOpen ? 1 : 0,
            marginTop: isSettingsOpen ? '0.75rem' : '0',
          }}
        >
          <div className="divider w-full h-px bg-[#e0e0e0] mb-3"></div>
          <SettingsPanel />
        </div>
      </div>
      <div
        className="w-full max-w-[400px] grid transition-all duration-300 ease-in-out"
        style={{
          gridTemplateRows: isSettingsOpen ? '1fr' : '0fr',
          opacity: isSettingsOpen ? 1 : 0,
          transform: `translateY(${isSettingsOpen ? '0' : '-10px'})`,
          marginTop: isSettingsOpen ? '0.75rem' : '0',
          pointerEvents: isSettingsOpen ? 'auto' : 'none',
        }}
      >
        <div className="overflow-hidden">
          <Footer />
        </div>
      </div>
    </main>
  );
}
