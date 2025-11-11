import React, { useState, useEffect } from 'react';
import { WindowState, WindowId } from '../types';

interface TaskbarProps {
  windows: WindowState[];
  onToggleWindow: (id: WindowId) => void;
  activeWindowId: WindowId | null;
}

const Taskbar: React.FC<TaskbarProps> = ({ windows, onToggleWindow, activeWindowId }) => {
  const [time, setTime] = useState(new Date());
  const [isStartOpen, setIsStartOpen] = useState(false);

  useEffect(() => {
    const timer = setInterval(() => setTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="fixed bottom-0 left-0 right-0 h-12 bg-win-gray border-t-2 border-win-light flex items-center px-1 z-[9999] select-none">
      {/* Start Button */}
      <div className="relative">
        <button 
          className={`flex items-center gap-1 px-2 py-1 font-bold tracking-wide mr-2 win-border-outset active:win-border-inset ${isStartOpen ? 'win-border-inset bg-gray-300' : ''}`}
          onClick={() => setIsStartOpen(!isStartOpen)}
        >
          <img src="https://win98icons.alexmeub.com/icons/png/windows_slanted-1.png" alt="logo" className="w-5 h-5" />
          Start
        </button>

        {/* Start Menu */}
        {isStartOpen && (
          <div className="absolute bottom-12 left-0 w-64 bg-win-gray win-border-outset shadow-xl flex flex-col">
            <div className="bg-win-blue h-full w-8 absolute left-0 top-0 bottom-0 flex items-end">
               <span className="text-white -rotate-90 font-bold text-xl mb-8 whitespace-nowrap tracking-widest">JAKKRAPAT<span className="text-win-gray">95</span></span>
            </div>
            <div className="pl-10 py-1 flex flex-col">
                <div className="hover:bg-win-blue hover:text-white px-2 py-2 flex items-center gap-3 cursor-pointer" onClick={() => { onToggleWindow('about'); setIsStartOpen(false); }}>
                    <img src="https://win98icons.alexmeub.com/icons/png/computer_explorer-0.png" className="w-8 h-8" />
                    <span className="text-sm">My Computer</span>
                </div>
                <div className="hover:bg-win-blue hover:text-white px-2 py-2 flex items-center gap-3 cursor-pointer" onClick={() => { onToggleWindow('projects'); setIsStartOpen(false); }}>
                    <img src="https://win98icons.alexmeub.com/icons/png/directory_open_file_mydocs-0.png" className="w-8 h-8" />
                    <span className="text-sm">Creating</span>
                </div>
                <div className="hover:bg-win-blue hover:text-white px-2 py-2 flex items-center gap-3 cursor-pointer" onClick={() => { onToggleWindow('resources'); setIsStartOpen(false); }}>
                    <img src="https://win98icons.alexmeub.com/icons/png/msie2-2.png" className="w-8 h-8" />
                    <span className="text-sm">Resources</span>
                </div>
                 <div className="hover:bg-win-blue hover:text-white px-2 py-2 flex items-center gap-3 cursor-pointer" onClick={() => { onToggleWindow('chat'); setIsStartOpen(false); }}>
                    <img src="https://win98icons.alexmeub.com/icons/png/aol_messenger-0.png" className="w-8 h-8" />
                    <span className="text-sm">Jakkrapat AI</span>
                </div>
                <div className="border-t border-gray-400 my-1"></div>
                <div className="hover:bg-win-blue hover:text-white px-2 py-2 flex items-center gap-3 cursor-pointer">
                    <img src="https://win98icons.alexmeub.com/icons/png/shut_down_cool-0.png" className="w-8 h-8" />
                    <span className="text-sm">Shut Down...</span>
                </div>
            </div>
          </div>
        )}
      </div>

      {/* Window Tabs */}
      <div className="flex-1 flex gap-1 overflow-hidden px-1">
        {windows.filter(w => w.isOpen).map(window => (
          <button
            key={window.id}
            onClick={() => onToggleWindow(window.id)}
            className={`flex items-center gap-2 px-2 max-w-[160px] w-full text-xs truncate ${
              activeWindowId === window.id && !window.isMinimized 
              ? 'win-border-inset bg-gray-300 font-bold' 
              : 'win-border-outset'
            }`}
          >
            <img src={
                window.id === 'about' ? "https://win98icons.alexmeub.com/icons/png/computer_explorer-0.png" :
                window.id === 'projects' ? "https://win98icons.alexmeub.com/icons/png/directory_open_file_mydocs-0.png" :
                window.id === 'resources' ? "https://win98icons.alexmeub.com/icons/png/msie2-2.png" :
                "https://win98icons.alexmeub.com/icons/png/aol_messenger-0.png"
            } className="w-4 h-4" alt="" />
            {window.title}
          </button>
        ))}
      </div>

      {/* Tray */}
      <div className="win-border-inset px-2 py-1 flex items-center gap-2 min-w-[100px] justify-between bg-win-gray">
        <img src="https://win98icons.alexmeub.com/icons/png/loudspeaker_rays-0.png" className="w-4 h-4" alt="vol" />
        <span className="text-xs font-sans">{time.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</span>
      </div>
    </div>
  );
};

export default Taskbar;
