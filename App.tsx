
import React, { useState, useEffect } from 'react';
import { Dashboard } from './components/Dashboard';

export default function App() {
  const [isAdmin, setIsAdmin] = useState(false);
  const [isDarkMode, setIsDarkMode] = useState(true);

  useEffect(() => {
    if (isDarkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [isDarkMode]);

  return (
    <div className="h-screen w-full bg-white dark:bg-[#030712] text-slate-900 dark:text-white overflow-hidden font-['Pretendard'] transition-colors duration-300">
      <Dashboard 
        isAdmin={isAdmin} 
        setIsAdmin={setIsAdmin} 
        isDarkMode={isDarkMode}
        toggleTheme={() => setIsDarkMode(prev => !prev)}
      />
    </div>
  );
}
