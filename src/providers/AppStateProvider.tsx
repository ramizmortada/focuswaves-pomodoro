'use client'

import { createContext, useContext, useReducer, ReactNode, useEffect } from 'react'
import { AppState, Action } from '@/lib/types/appState'
import { appReducer } from '@/lib/state/appReducer'
import { initialState } from '@/lib/state/initialState'

type AppStateContextType = {
  state: AppState;
  dispatch: React.Dispatch<Action>;
}

export const AppStateContext = createContext<AppStateContextType | undefined>(undefined);

const loadInitialState = (): AppState => {
  if (typeof window === 'undefined') return initialState;
  
  try {
    const savedState = localStorage.getItem('pomodoroState');
    if (!savedState) return initialState;
    
    const parsed = JSON.parse(savedState);
    const lastSavedDate = localStorage.getItem('lastSavedDate');
    const today = new Date().toLocaleDateString();
    
    // Reset daily count if it's a new day
    if (lastSavedDate !== today) {
      parsed.dailyFocusCount = 0;
      localStorage.setItem('lastSavedDate', today);
    }
    
    return {
      ...initialState,
      ...parsed,
      currentMode: 'focus',
      sessionCount: 1,  // Reset session count to 1 on app restart
      timerStates: {
        focus: { 
          isRunning: false, 
          remaining: parsed.focusTime * 60000 || initialState.focusTime * 60000, 
          duration: parsed.focusTime * 60000 || initialState.focusTime * 60000 
        },
        shortBreak: { 
          isRunning: false, 
          remaining: parsed.shortBreakTime * 60000 || initialState.shortBreakTime * 60000, 
          duration: parsed.shortBreakTime * 60000 || initialState.shortBreakTime * 60000 
        },
        longBreak: { 
          isRunning: false, 
          remaining: parsed.longBreakTime * 60000 || initialState.longBreakTime * 60000, 
          duration: parsed.longBreakTime * 60000 || initialState.longBreakTime * 60000 
        }
      }
    };
  } catch (error) {
    console.error('Error loading saved state:', error);
    return initialState;
  }
};

export function AppStateProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(appReducer, initialState);
  
  useEffect(() => {
    const savedState = loadInitialState();
    if (savedState !== initialState) {
      dispatch({ type: 'UPDATE_SETTINGS', payload: savedState });
    }
  }, []);

  useEffect(() => {
    if (typeof window !== 'undefined') {
      localStorage.setItem('pomodoroState', JSON.stringify(state));
      localStorage.setItem('lastSavedDate', new Date().toLocaleDateString());
    }
  }, [state]);

  return (
    <AppStateContext.Provider value={{ state, dispatch }}>
      {children}
    </AppStateContext.Provider>
  );
}

export function useAppState() {
  const context = useContext(AppStateContext);
  if (context === undefined) {
    throw new Error('useAppState must be used within an AppStateProvider');
  }
  return context;
}