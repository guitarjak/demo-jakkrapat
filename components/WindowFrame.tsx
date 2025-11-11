import React from 'react';
import { X, Minus, Square } from 'lucide-react';
import { WindowId } from '../types';

interface WindowFrameProps {
  id: WindowId;
  title: string;
  isOpen: boolean;
  isMinimized: boolean;
  zIndex: number;
  onClose: (id: WindowId) => void;
  onMinimize: (id: WindowId) => void;
  onFocus: (id: WindowId) => void;
  children: React.ReactNode;
  className?: string;
}

const WindowFrame: React.FC<WindowFrameProps> = ({
  id,
  title,
  isOpen,
  isMinimized,
  zIndex,
  onClose,
  onMinimize,
  onFocus,
  children,
  className = ""
}) => {
  if (!isOpen || isMinimized) return null;

  return (
    <div 
      className={`absolute top-4 left-4 right-4 bottom-20 md:auto md:w-[800px] md:h-[600px] md:top-[10%] md:left-[50%] md:-translate-x-1/2 bg-win-gray win-border-outset flex flex-col shadow-xl ${className}`}
      style={{ zIndex }}
      onClick={() => onFocus(id)}
    >
      {/* Title Bar */}
      <div className="bg-win-blue px-2 py-1 flex justify-between items-center select-none cursor-default">
        <div className="flex items-center gap-2">
            <img src="https://win98icons.alexmeub.com/icons/png/computer_explorer-0.png" className="w-4 h-4" alt="icon" />
            <span className="text-white font-bold font-sans text-sm tracking-wide">{title}</span>
        </div>
        <div className="flex gap-1">
          <button 
            onClick={(e) => { e.stopPropagation(); onMinimize(id); }}
            className="w-5 h-5 bg-win-gray win-border-outset flex items-center justify-center active:win-border-inset"
          >
            <Minus size={12} className="text-black" />
          </button>
          <button 
            className="w-5 h-5 bg-win-gray win-border-outset flex items-center justify-center active:win-border-inset opacity-50 cursor-not-allowed"
          >
            <Square size={10} className="text-black" />
          </button>
          <button 
            onClick={(e) => { e.stopPropagation(); onClose(id); }}
            className="w-5 h-5 bg-win-gray win-border-outset flex items-center justify-center active:win-border-inset ml-1"
          >
            <X size={12} className="text-black" />
          </button>
        </div>
      </div>

      {/* Menu Bar (Fake) */}
      <div className="px-2 py-1 flex gap-4 text-sm select-none border-b border-win-shadow/20">
        <span className="underline cursor-pointer">F</span>ile
        <span className="underline cursor-pointer">E</span>dit
        <span className="underline cursor-pointer">V</span>iew
        <span className="underline cursor-pointer">H</span>elp
      </div>

      {/* Content Area */}
      <div className="flex-1 overflow-auto p-1">
        <div className="h-full bg-white win-border-inset overflow-auto p-4">
            {children}
        </div>
      </div>
      
      {/* Status Bar */}
      <div className="px-2 py-1 text-xs border-t border-win-shadow/20 text-gray-600 flex justify-between">
        <span>1 object(s) selected</span>
        <span>0 bytes</span>
      </div>
    </div>
  );
};

export default WindowFrame;
