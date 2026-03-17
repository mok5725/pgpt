
import React, { useEffect, useState } from 'react';

export const LandingPage: React.FC = () => {
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMousePos({ x: e.clientX, y: e.clientY });
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  return (
    <div className="relative w-full h-full bg-white dark:bg-[#020617] text-slate-900 dark:text-white overflow-hidden font-['Pretendard'] selection:bg-blue-500/30 transition-colors duration-300">
      
      {/* Mouse Follow Spotlight Effect - Dark mode only mostly visible */}
      <div 
        className="pointer-events-none absolute inset-0 z-0 transition-opacity duration-300 hidden dark:block"
        style={{
          background: `radial-gradient(600px circle at ${mousePos.x - 320}px ${mousePos.y}px, rgba(29, 78, 216, 0.15), transparent 80%)`,
        }}
      />
      
      {/* Static Background Glow (Center Blue) */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] md:w-[800px] md:h-[600px] bg-blue-400/10 dark:bg-blue-600/20 blur-[100px] rounded-full pointer-events-none z-0 opacity-50 animate-pulse" />

      {/* Main Content */}
      <div className="relative z-10 flex flex-col items-center justify-center h-full text-center px-4">
        
        {/* Badge */}
        <div className="mb-8 animate-in slide-in-from-bottom-6 fade-in duration-1000">
           <div className="inline-block px-5 py-2 rounded-full bg-slate-100 dark:bg-[#0f172a]/80 border border-slate-200 dark:border-[#1e293b] shadow-[0_0_20px_rgba(34,211,238,0.15)] backdrop-blur-sm">
             <span className="text-blue-600 dark:text-cyan-400 font-semibold text-sm tracking-wide">Work-way Transformation</span>
           </div>
        </div>

        {/* Main Title Area */}
        <div className="space-y-2 mb-10 animate-in slide-in-from-bottom-8 fade-in duration-1000 delay-100">
          <h2 className="text-5xl md:text-7xl lg:text-8xl font-black text-slate-900 dark:text-white tracking-tighter drop-shadow-2xl">
            포스코
          </h2>
          <h2 className="text-5xl md:text-7xl lg:text-8xl font-black text-blue-600 dark:text-[#60A5FA] tracking-tighter drop-shadow-[0_0_35px_rgba(59,130,246,0.6)]">
            P-GPT 업무활용
          </h2>
        </div>

        {/* Subtitle */}
        <div className="mb-16 animate-in slide-in-from-bottom-8 fade-in duration-1000 delay-200">
          <p className="text-slate-500 dark:text-slate-400 text-lg md:text-xl font-light tracking-[0.1em]">
            좌측 메뉴에서 실습할 내용을 선택해주세요.
          </p>
        </div>
      </div>
    </div>
  );
};
