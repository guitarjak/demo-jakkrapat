import React, { useState } from 'react';
import { Menu, X } from 'lucide-react';

const Navbar: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);

  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
      setIsOpen(false);
    }
  };

  return (
    <nav className="sticky top-0 z-50 bg-win-gray win-border-outset px-2 py-1 flex items-center justify-between shadow-lg">
      {/* Logo / Start */}
      <div 
        className="flex items-center gap-2 px-2 py-1 cursor-pointer hover:bg-win-blue hover:text-white transition-colors"
        onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
      >
        <img src="https://win98icons.alexmeub.com/icons/png/windows_slanted-1.png" alt="logo" className="w-6 h-6" />
        <span className="font-bold text-lg tracking-tight">Start</span>
      </div>

      {/* Desktop Links */}
      <div className="hidden md:flex gap-2">
        <button onClick={() => scrollTo('about')} className="px-4 py-1 win-border-outset hover:win-border-inset active:bg-gray-300 text-sm font-bold">
          About
        </button>
        <button onClick={() => scrollTo('projects')} className="px-4 py-1 win-border-outset hover:win-border-inset active:bg-gray-300 text-sm font-bold">
          Creating
        </button>
        <button onClick={() => scrollTo('chat')} className="px-4 py-1 win-border-outset hover:win-border-inset active:bg-gray-300 text-sm font-bold">
          AI Assistant
        </button>
      </div>

      {/* Mobile Menu Button */}
      <button 
        className="md:hidden p-1 win-border-outset active:win-border-inset"
        onClick={() => setIsOpen(!isOpen)}
      >
        {isOpen ? <X size={20} /> : <Menu size={20} />}
      </button>

      {/* Mobile Dropdown */}
      {isOpen && (
        <div className="absolute top-full left-0 right-0 bg-win-gray win-border-outset p-2 flex flex-col gap-2 shadow-2xl border-t-0">
           <button onClick={() => scrollTo('about')} className="text-left px-4 py-3 hover:bg-win-blue hover:text-white flex items-center gap-2">
             <img src="https://win98icons.alexmeub.com/icons/png/computer_explorer-0.png" className="w-5 h-5" />
             About
           </button>
           <button onClick={() => scrollTo('projects')} className="text-left px-4 py-3 hover:bg-win-blue hover:text-white flex items-center gap-2">
             <img src="https://win98icons.alexmeub.com/icons/png/directory_open_file_mydocs-0.png" className="w-5 h-5" />
             Creating
           </button>
           <button onClick={() => scrollTo('chat')} className="text-left px-4 py-3 hover:bg-win-blue hover:text-white flex items-center gap-2">
             <img src="https://win98icons.alexmeub.com/icons/png/aol_messenger-0.png" className="w-5 h-5" />
             AI Assistant
           </button>
        </div>
      )}
    </nav>
  );
};

export default Navbar;