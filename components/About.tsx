import React from 'react';
import { Bot, TrendingUp, Brain, Coffee } from 'lucide-react';

const About: React.FC = () => {
  return (
    <div className="font-mono text-sm">
      <div className="flex items-center gap-4 mb-6 border-b border-gray-300 pb-4">
        <img src="https://win98icons.alexmeub.com/icons/png/computer_explorer-0.png" className="w-16 h-16" alt="Me" />
        <div>
            <h1 className="text-2xl font-bold mb-1">System Properties</h1>
            <p className="text-gray-500">Jakkrapat "Guitar" OS</p>
            <p className="text-gray-500">Version 2025.1 (Build: Onsen)</p>
        </div>
      </div>

      <div className="space-y-6">
        <section className="bg-yellow-50 border border-yellow-200 p-4 text-black font-serif">
            <h3 className="font-bold mb-2">📝 NOTE.TXT</h3>
            <p className="mb-2">Hello people, my name is Guitar!</p>
            <p className="mb-2">
                อดีตพนักงานประจำ เปลี่ยนงานมาเรื่อยๆ เพราะหาตัวเองไม่เจอซักที...
                จนค้นพบพลังของ AI & Automation.
            </p>
            <p>
                "ถ้าทุกคนมีชีวิตแบบนี้ก็ดีเนอะ แฮปปี้ โลกคงวุ่นวายน้อยกว่านี้" 
                — Memo from Monday Morning Onsen.
            </p>
        </section>

        <div>
            <h3 className="font-bold bg-win-blue text-white px-1 mb-2 inline-block">Hardware / Skills</h3>
            <ul className="grid grid-cols-1 md:grid-cols-2 gap-2">
                <li className="flex items-center gap-2 p-2 border border-transparent hover:border-gray-400 hover:bg-gray-100 cursor-pointer">
                    <Bot size={16} className="text-blue-800"/> 
                    <span>AI Automation (AAA)</span>
                </li>
                <li className="flex items-center gap-2 p-2 border border-transparent hover:border-gray-400 hover:bg-gray-100 cursor-pointer">
                    <TrendingUp size={16} className="text-green-800"/> 
                    <span>Internet Income Streams</span>
                </li>
                <li className="flex items-center gap-2 p-2 border border-transparent hover:border-gray-400 hover:bg-gray-100 cursor-pointer">
                    <Brain size={16} className="text-purple-800"/> 
                    <span>Dead Simple Productivity</span>
                </li>
                <li className="flex items-center gap-2 p-2 border border-transparent hover:border-gray-400 hover:bg-gray-100 cursor-pointer">
                    <Coffee size={16} className="text-yellow-800"/> 
                    <span>Life Design</span>
                </li>
            </ul>
        </div>
      </div>
    </div>
  );
};

export default About;
