import React from 'react';
import { Bot, TrendingUp, Brain, Coffee, Monitor } from 'lucide-react';

const Hero: React.FC = () => {
  return (
    <div className="flex flex-col md:flex-row gap-6 font-mono text-sm">
      {/* Avatar / ID Card */}
      <div className="w-full md:w-1/3 shrink-0 flex flex-col items-center">
        <div className="bg-gray-200 p-4 win-border-inset w-full flex justify-center mb-4">
             <img 
                src="https://api.dicebear.com/7.x/avataaars/svg?seed=Guitar&backgroundColor=c0c0c0" 
                alt="Avatar" 
                className="w-32 h-32 rounded-full border-4 border-win-gray shadow-lg"
             />
        </div>
        <div className="w-full bg-win-blue text-white p-2 text-center font-bold mb-2">
            JAKKRAPAT (GUITAR)
        </div>
        <div className="grid grid-cols-2 gap-2 w-full">
             <div className="bg-gray-100 p-2 text-center border border-gray-400 cursor-help" title="AI Automation">
                <Bot className="mx-auto mb-1 text-blue-800" size={20} />
                <span className="text-xs">AAA</span>
             </div>
             <div className="bg-gray-100 p-2 text-center border border-gray-400 cursor-help" title="Internet Income">
                <TrendingUp className="mx-auto mb-1 text-green-800" size={20} />
                <span className="text-xs">Income</span>
             </div>
             <div className="bg-gray-100 p-2 text-center border border-gray-400 cursor-help" title="Productivity">
                <Brain className="mx-auto mb-1 text-purple-800" size={20} />
                <span className="text-xs">Focus</span>
             </div>
             <div className="bg-gray-100 p-2 text-center border border-gray-400 cursor-help" title="Developer">
                <Monitor className="mx-auto mb-1 text-gray-800" size={20} />
                <span className="text-xs">Dev</span>
             </div>
        </div>
      </div>

      {/* Text Content */}
      <div className="flex-1 space-y-4">
        <h1 className="text-2xl md:text-3xl font-bold font-serif border-b-2 border-gray-300 pb-2">
            Hello people, <br/>my name is Guitar! 👋
        </h1>
        
        <div className="bg-yellow-50 border border-yellow-200 p-4 text-black shadow-sm relative">
            <div className="absolute -top-3 left-4 bg-yellow-200 px-2 text-xs border border-yellow-400 font-bold">
                README.TXT
            </div>
            <p className="mb-4 leading-relaxed mt-2">
                อดีตพนักงานประจำ เปลี่ยนงานมาเรื่อยๆ เพราะหาตัวเองไม่เจอซักที... 
                จนกระทั่งค้นพบ <span className="bg-blue-100 px-1 font-bold">Internet Income Streams</span> และ 
                <span className="bg-purple-100 px-1 font-bold">AI Automation</span>.
            </p>
            <p className="leading-relaxed">
                "ถ้าทุกคนมีชีวิตแบบนี้ก็ดีเนอะ แฮปปี้ โลกคงวุ่นวายน้อยกว่านี้"
                <br/>
                <span className="text-gray-500 text-xs block mt-2">— Thoughts from a Monday morning Onsen.</span>
            </p>
        </div>

        <div>
             <h3 className="font-bold mb-2 flex items-center gap-2">
                <Coffee size={16} />
                Current Status:
             </h3>
             <ul className="list-disc pl-5 space-y-1 text-gray-700">
                <li>Building <strong>Just Forr Fun</strong> (AAA)</li>
                <li>Writing for <strong>Dead Simple Productivity</strong></li>
                <li>Eating Onigiri @ Mom's Shop</li>
             </ul>
        </div>
      </div>
    </div>
  );
};

export default Hero;