import React from 'react';
import Navbar from './components/Navbar';
import RetroWindow from './components/RetroWindow';
import Hero from './components/Hero';
import Projects from './components/Projects';
import AIChatWidget from './components/AIChatWidget';
import Contact from './components/Contact';

const App: React.FC = () => {
  return (
    <div className="min-h-screen bg-win-teal font-sans pb-10">
      <Navbar />

      <main className="container mx-auto px-4 py-8 space-y-10 max-w-5xl">
        
        {/* Hero / About Section */}
        <section id="about">
          <RetroWindow 
            title="System Properties - Jakkrapat" 
            icon="https://win98icons.alexmeub.com/icons/png/computer_explorer-0.png"
          >
            <Hero />
          </RetroWindow>
        </section>

        {/* Projects Section */}
        <section id="projects">
          <RetroWindow 
            title="C:\Users\Jakkrapat\Documents\Creating" 
            icon="https://win98icons.alexmeub.com/icons/png/directory_open_file_mydocs-0.png"
          >
            <Projects />
          </RetroWindow>
        </section>

        {/* AI Chat Section */}
        <section id="chat">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
             {/* Chat Widget */}
             <div className="md:col-span-2">
                <RetroWindow 
                    title="Jakkrapat AI - Instant Messenger" 
                    icon="https://win98icons.alexmeub.com/icons/png/aol_messenger-0.png"
                    className="h-[500px]"
                >
                    <AIChatWidget />
                </RetroWindow>
             </div>

             {/* Contact / Socials */}
             <div className="md:col-span-1">
                <RetroWindow 
                    title="Address Book" 
                    icon="https://win98icons.alexmeub.com/icons/png/address_book_user-1.png"
                    className="h-full min-h-[200px]"
                >
                    <Contact />
                </RetroWindow>
             </div>
          </div>
        </section>

      </main>

      <footer className="text-center text-white text-xs font-mono opacity-60 pb-4">
         © 2025 Jakkrapat. All rights reserved. | Powered by React & Tailwind
      </footer>
    </div>
  );
};

export default App;