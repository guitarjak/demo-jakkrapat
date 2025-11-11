import React from 'react';
import { X, Minus, Square } from 'lucide-react';

interface RetroWindowProps {
  title: string;
  icon?: string;
  children: React.ReactNode;
  className?: string;
  id?: string;
}

const RetroWindow: React.FC<RetroWindowProps> = ({
  title,
  icon = "https://win98icons.alexmeub.com/icons/png/computer_explorer-0.png",
  children,
  className = "",
  id
}) => {
  return (
    <div id={id} className={`bg-win-gray win-border-outset flex flex-col shadow-xl ${className}`}>
      {/* Title Bar */}
      <div className="bg-win-blue px-2 py-1 flex justify-between items-center select-none">
        <div className="flex items-center gap-2">
            <img src={icon} className="w-4 h-4" alt="icon" />
            <span className="text-white font-bold font-sans text-sm tracking-wide line-clamp-1">{title}</span>
        </div>
        <div className="flex gap-1 shrink-0">
          <div className="w-4 h-4 md:w-5 md:h-5 bg-win-gray win-border-outset flex items-center justify-center active:win-border-inset cursor-pointer">
            <Minus size={10} className="text-black" />
          </div>
          <div className="w-4 h-4 md:w-5 md:h-5 bg-win-gray win-border-outset flex items-center justify-center active:win-border-inset cursor-pointer">
            <Square size={8} className="text-black" />
          </div>
          <div className="w-4 h-4 md:w-5 md:h-5 bg-win-gray win-border-outset flex items-center justify-center ml-1 active:win-border-inset cursor-pointer">
            <X size={10} className="text-black" />
          </div>
        </div>
      </div>

      {/* Menu Bar */}
      <div className="px-1 py-0.5 flex text-sm select-none text-black hidden md:flex">
        <div className="px-2 py-0.5 cursor-pointer hover:bg-win-blue hover:text-white">
            <span className="underline">F</span>ile
        </div>
        <div className="px-2 py-0.5 cursor-pointer hover:bg-win-blue hover:text-white">
            <span className="underline">E</span>dit
        </div>
        <div className="px-2 py-0.5 cursor-pointer hover:bg-win-blue hover:text-white">
            <span className="underline">V</span>iew
        </div>
        <div className="px-2 py-0.5 cursor-pointer hover:bg-win-blue hover:text-white">
            <span className="underline">H</span>elp
        </div>
      </div>

      {/* Content Area */}
      <div className="p-1 flex-1 flex flex-col min-h-0">
        <div className="bg-white win-border-inset p-4 h-full overflow-auto">
            {children}
        </div>
      </div>
      
      {/* Status Bar */}
      <div className="px-2 py-1 text-xs border-t border-win-shadow/20 text-gray-600 flex justify-between bg-win-gray">
        <span>1 object(s) selected</span>
        <span className="hidden sm:inline">My Computer</span>
      </div>
    </div>
  );
};

export default RetroWindow;