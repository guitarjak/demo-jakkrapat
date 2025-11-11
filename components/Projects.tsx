import React from 'react';
import { PROJECTS } from '../constants';
import { ExternalLink } from 'lucide-react';

const Projects: React.FC = () => {
  return (
    <div>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {PROJECTS.map((project) => (
          <a 
            key={project.id} 
            href={project.url || '#'} 
            target="_blank"
            rel="noreferrer"
            className="group flex flex-col items-center p-2 border border-transparent hover:bg-blue-100 hover:border-blue-300 border-dotted cursor-pointer text-center transition-none"
          >
            <div className="relative w-16 h-16 mb-2">
                <img 
                    src={project.image} 
                    alt={project.title} 
                    className="w-full h-full object-cover border-2 border-win-gray shadow-md"
                />
                <div className="absolute -bottom-1 -right-1 bg-white border border-black p-0.5">
                    <ExternalLink size={8} />
                </div>
            </div>
            <span className="text-sm font-sans text-black group-hover:bg-win-blue group-hover:text-white px-1 line-clamp-2">
                {project.title}
            </span>
            <span className="text-xs text-gray-500 mt-1 group-hover:text-gray-700">{project.category}</span>
          </a>
        ))}
      </div>

      <div className="mt-8 pt-4 border-t border-gray-300">
        <p className="text-xs text-gray-500 mb-2">C:\Users\Jakkrapat\Documents\Resources</p>
        <div className="flex gap-4">
            <div className="flex flex-col items-center w-20 cursor-pointer group">
                 <img src="https://win98icons.alexmeub.com/icons/png/briefcase-2.png" className="w-10 h-10" />
                 <span className="text-xs text-center mt-1 group-hover:bg-win-blue group-hover:text-white px-1">My Tools</span>
            </div>
            <div className="flex flex-col items-center w-20 cursor-pointer group">
                 <img src="https://win98icons.alexmeub.com/icons/png/world-3.png" className="w-10 h-10" />
                 <span className="text-xs text-center mt-1 group-hover:bg-win-blue group-hover:text-white px-1">Random Stuff</span>
            </div>
        </div>
      </div>
    </div>
  );
};

export default Projects;