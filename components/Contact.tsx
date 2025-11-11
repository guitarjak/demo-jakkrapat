import React from 'react';
import { SOCIAL_LINKS } from '../constants';

const Contact: React.FC = () => {
  return (
    <div className="p-4">
        <h2 className="font-bold mb-4">Contact Information</h2>
        <ul className="space-y-2">
            <li>Email: <a href="mailto:hello@jakkrapat.dev" className="text-blue-800 underline">hello@jakkrapat.dev</a></li>
        </ul>
        <div className="mt-6">
            <h3 className="font-bold mb-2">Social Networks</h3>
            <div className="flex gap-4">
                {SOCIAL_LINKS.map(link => (
                    <a key={link.name} href={link.url} className="flex flex-col items-center">
                         <div className="w-8 h-8 bg-gray-200 border border-gray-400 flex items-center justify-center mb-1">
                            <link.icon size={16} />
                         </div>
                         <span className="text-xs">{link.name}</span>
                    </a>
                ))}
            </div>
        </div>
    </div>
  );
};

export default Contact;
