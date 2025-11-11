import React, { useState, useRef, useEffect } from 'react';
import { Send, Loader2 } from 'lucide-react';
import { ChatMessage } from '../types';
import { sendMessageStream } from '../services/geminiService';

const AIChatWidget: React.FC = () => {
  const [messages, setMessages] = useState<ChatMessage[]>([
    { role: 'model', text: "Welcome to Jakkrapat AI Assistant v1.0..." },
    { role: 'model', text: "Initializing..." },
    { role: 'model', text: "Ready. Ask me about Guitar's projects or skills." }
  ]);
  const [inputValue, setInputValue] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSend = async () => {
    if (!inputValue.trim() || isTyping) return;

    const userMsg = inputValue;
    setInputValue('');
    setMessages(prev => [...prev, { role: 'user', text: userMsg }]);
    setIsTyping(true);

    try {
      const streamResult = await sendMessageStream(userMsg);
      
      let fullText = '';
      setMessages(prev => [...prev, { role: 'model', text: '' }]);

      for await (const chunk of streamResult) {
        const chunkText = chunk.text;
        if (chunkText) {
            fullText += chunkText;
            setMessages(prev => {
            const newMessages = [...prev];
            const lastMsg = newMessages[newMessages.length - 1];
            if (lastMsg.role === 'model') {
                lastMsg.text = fullText;
            }
            return newMessages;
            });
        }
      }
    } catch (error) {
      console.error("Chat error:", error);
      setMessages(prev => [...prev, { role: 'model', text: "Error: Connection timed out." }]);
    } finally {
      setIsTyping(false);
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  return (
    <div className="flex flex-col h-full font-mono text-sm">
      <div className="bg-black text-green-500 p-2 mb-2 win-border-inset font-mono text-xs">
        Connected to 127.0.0.1:8080
      </div>

      <div className="flex-1 bg-white win-border-inset p-2 overflow-y-auto space-y-2 mb-2">
        {messages.map((msg, idx) => (
          <div key={idx} className={`${msg.role === 'user' ? 'text-blue-800' : 'text-black'}`}>
            <span className="font-bold">
                {msg.role === 'user' ? '<Guest>' : '<JakkrapatAI>'}:
            </span>{' '}
            <span>{msg.text}</span>
          </div>
        ))}
        {isTyping && (
           <div className="text-gray-500 italic">&lt;Thinking...&gt;</div>
        )}
        <div ref={messagesEndRef} />
      </div>

      <div className="flex gap-2">
        <input
            type="text"
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            onKeyDown={handleKeyPress}
            className="flex-1 win-border-inset px-2 py-1 outline-none font-mono"
            placeholder="Type message..."
            disabled={isTyping}
            autoFocus
        />
        <button 
            onClick={handleSend}
            disabled={!inputValue.trim() || isTyping}
            className="win-border-outset px-4 bg-win-gray active:win-border-inset flex items-center justify-center"
        >
            {isTyping ? <Loader2 size={14} className="animate-spin" /> : <span className="text-xs font-bold">SEND</span>}
        </button>
      </div>
    </div>
  );
};

export default AIChatWidget;
