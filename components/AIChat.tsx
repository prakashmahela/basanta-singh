
import React, { useState, useRef, useEffect } from 'react';
import { MessageSquare, Send, X, Bot, Loader2 } from 'lucide-react';
import { getGeminiResponse } from '../services/geminiService';
import { ChatMessage } from '../types';

const AIChat: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([
    { role: 'model', text: 'Cabinet Portal Assistant online. How may I assist your query regarding Manipur\'s educational roadmap?' }
  ]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, isLoading]);

  const handleSend = async () => {
    if (!input.trim() || isLoading) return;

    const userMessage = input.trim();
    setInput('');
    setMessages(prev => [...prev, { role: 'user', text: userMessage }]);
    setIsLoading(true);

    const aiResponse = await getGeminiResponse(userMessage, messages);
    
    setMessages(prev => [...prev, { role: 'model', text: aiResponse }]);
    setIsLoading(false);
  };

  return (
    <>
      <button
        onClick={() => setIsOpen(true)}
        className={`fixed bottom-8 right-8 z-40 bg-brand-accent text-black p-6 rounded-full shadow-[0_0_50px_rgba(245,158,11,0.4)] hover:bg-white transition-all transform hover:scale-110 flex items-center justify-center ${isOpen ? 'scale-0' : 'scale-100'}`}
      >
        <MessageSquare className="w-6 h-6" />
        <span className="ml-3 font-black hidden sm:inline text-xs uppercase tracking-widest">Portal Support</span>
      </button>

      <div className={`fixed bottom-8 right-8 z-50 w-full max-w-[440px] h-[700px] max-h-[90vh] bg-zinc-950/90 backdrop-blur-3xl border border-white/5 rounded-[3rem] shadow-[0_50px_100px_-20px_rgba(0,0,0,1)] flex flex-col transition-all duration-700 transform ${isOpen ? 'translate-y-0 opacity-100 scale-100' : 'translate-y-10 opacity-0 scale-95 pointer-events-none'}`}>
        {/* Header */}
        <div className="p-10 bg-zinc-900/50 rounded-t-[3rem] flex justify-between items-center relative overflow-hidden border-b border-white/5">
          <div className="flex items-center space-x-5 relative z-10">
            <div className="w-14 h-14 rounded-2xl bg-brand-accent flex items-center justify-center">
              <Bot className="w-8 h-8 text-black" />
            </div>
            <div>
              <h3 className="font-black text-white text-xl tracking-tight">Ministry Intel</h3>
              <p className="text-[10px] text-brand-accent font-black uppercase tracking-[0.2em]">Gen AI Interface</p>
            </div>
          </div>
          <button onClick={() => setIsOpen(false)} className="bg-white/5 p-3 rounded-full text-slate-500 hover:text-white transition-colors">
            <X className="w-6 h-6" />
          </button>
        </div>

        {/* Messages */}
        <div ref={scrollRef} className="flex-1 overflow-y-auto p-10 space-y-8">
          {messages.map((m, i) => (
            <div key={i} className={`flex ${m.role === 'user' ? 'justify-end' : 'justify-start'}`}>
              <div className={`flex max-w-[90%] space-x-4 ${m.role === 'user' ? 'flex-row-reverse space-x-reverse' : 'flex-row'}`}>
                <div className={`p-6 rounded-[2rem] text-sm font-medium leading-relaxed ${m.role === 'user' ? 'bg-brand-accent text-black rounded-tr-none' : 'bg-white/5 border border-white/10 text-slate-300 rounded-tl-none'}`}>
                  {m.text}
                </div>
              </div>
            </div>
          ))}
          {isLoading && (
            <div className="flex justify-start">
              <div className="bg-white/5 border border-white/10 p-6 rounded-[2rem] rounded-tl-none flex items-center space-x-4">
                <Loader2 className="w-4 h-4 animate-spin text-brand-accent" />
                <span className="text-[10px] text-slate-500 font-black tracking-widest">PROCESSING QUERY...</span>
              </div>
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="p-10 pt-0">
          <div className="flex items-center space-x-4 bg-white/5 rounded-[2rem] px-8 py-3 border border-white/5 focus-within:border-brand-accent/50 transition-all">
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleSend()}
              placeholder="Search policies..."
              className="flex-1 bg-transparent py-4 text-sm focus:outline-none text-white font-medium placeholder:text-slate-700"
            />
            <button
              onClick={handleSend}
              disabled={isLoading || !input.trim()}
              className="text-brand-accent hover:text-white disabled:opacity-20 transition-colors"
            >
              <Send className="w-7 h-7" />
            </button>
          </div>
        </div>
      </div>
    </>
  );
};

export default AIChat;
