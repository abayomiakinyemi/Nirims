
import React, { useState, useRef, useEffect } from 'react';
import { MessageSquare, X, Send, Bot, Loader2 } from 'lucide-react';
import { GoogleGenAI, Chat, GenerateContentResponse } from "@google/genai";

interface Message {
  role: 'user' | 'model';
  text: string;
}

const AIHelper: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [input, setInput] = useState('');
  const [messages, setMessages] = useState<Message[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const chatRef = useRef<Chat | null>(null);
  const scrollRef = useRef<HTMLDivElement>(null);

  // Automatically scroll to the bottom when messages update
  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, isLoading]);

  // Initialize the Gemini chat session with specific system instructions
  const initChat = () => {
    if (!chatRef.current) {
      // Use process.env.API_KEY as per coding guidelines
      const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
      chatRef.current = ai.chats.create({
        model: 'gemini-3-flash-preview',
        config: {
          systemInstruction: `You are a professional regulatory assistant for NAFDAC (National Agency for Food and Drug Administration and Control) in Nigeria. 
          Your goal is to help users navigate the Integrated Regulatory Information Management System (iRIMS).
          Provide helpful information about:
          - Product registration for food, drugs, and cosmetics.
          - GMP inspection requirements and scheduling.
          - Application tracking using reference numbers.
          - Laboratory testing workflows.
          Always maintain a helpful, clear, and formal tone. If a user asks something outside NAFDAC's regulatory scope, politely redirect them.`,
        },
      });
    }
  };

  const handleSend = async (text: string = input) => {
    const trimmedInput = text.trim();
    if (!trimmedInput || isLoading) return;

    initChat();
    
    // Add user message to state
    const userMsg: Message = { role: 'user', text: trimmedInput };
    setMessages(prev => [...prev, userMsg]);
    setInput('');
    setIsLoading(true);

    try {
      // Use streaming for a better user experience
      const responseStream = await chatRef.current!.sendMessageStream({ message: trimmedInput });
      
      let fullResponseText = '';
      // Initial empty message for the model response
      setMessages(prev => [...prev, { role: 'model', text: '' }]);

      for await (const chunk of responseStream) {
        // Access .text property directly as per guidelines (do not use .text())
        const chunkText = (chunk as GenerateContentResponse).text || '';
        fullResponseText += chunkText;
        
        // Update the last message in the list
        setMessages(prev => {
          const newMessages = [...prev];
          newMessages[newMessages.length - 1] = { role: 'model', text: fullResponseText };
          return newMessages;
        });
      }
    } catch (error) {
      console.error("Gemini API Error:", error);
      setMessages(prev => [...prev, { 
        role: 'model', 
        text: "I apologize, but I'm having trouble connecting to the NAFDAC regulatory service. Please try again in a moment or contact our helpdesk." 
      }]);
    } finally {
      setIsLoading(false);
    }
  };

  const suggestions = [
    "What are the fees for drug registration?",
    "How do I apply for GMP inspection?",
    "What is the average review time for applications?"
  ];

  return (
    <div className="fixed bottom-8 right-8 z-[60]">
      {isOpen ? (
        <div className="bg-white w-[380px] h-[550px] rounded-3xl shadow-2xl border border-gray-100 flex flex-col overflow-hidden animate-in slide-in-from-bottom-10 duration-300">
          {/* AI Header */}
          <div className="nafdac-gradient p-6 text-white flex justify-between items-center shrink-0">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-white/20 rounded-full flex items-center justify-center">
                <Bot className="w-6 h-6" />
              </div>
              <div>
                <p className="font-bold text-sm">Regulatory AI</p>
                <div className="flex items-center gap-1">
                  <span className="w-2 h-2 bg-emerald-400 rounded-full animate-pulse"></span>
                  <p className="text-[10px] opacity-80 uppercase tracking-widest font-bold">Online</p>
                </div>
              </div>
            </div>
            <button onClick={() => setIsOpen(false)} className="p-2 hover:bg-white/10 rounded-lg transition-colors">
              <X className="w-5 h-5" />
            </button>
          </div>
          
          {/* Chat Messages */}
          <div 
            ref={scrollRef}
            className="flex-grow p-4 overflow-y-auto bg-gray-50/30 space-y-4"
          >
            {messages.length === 0 ? (
              <div className="flex flex-col justify-center items-center text-center h-full px-6">
                <div className="w-16 h-16 bg-white border border-gray-100 rounded-full flex items-center justify-center mb-4 shadow-sm">
                  <Bot className="w-8 h-8 text-nafdac-green" />
                </div>
                <h4 className="font-bold text-gray-800 mb-2 text-sm">Welcome to iRIMS Assistant</h4>
                <p className="text-xs text-gray-500 mb-6">
                  I can help with registration fees, templates, or tracking your application progress.
                </p>
                <div className="w-full space-y-2">
                  {suggestions.map((q, idx) => (
                    <button 
                      key={idx}
                      onClick={() => handleSend(q)}
                      className="w-full p-3 bg-white border border-gray-100 text-[11px] text-gray-600 rounded-xl hover:bg-nafdac-green hover:text-white hover:border-nafdac-green transition-all text-left font-semibold shadow-sm"
                    >
                      "{q}"
                    </button>
                  ))}
                </div>
              </div>
            ) : (
              messages.map((msg, idx) => (
                <div key={idx} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                  <div className={`max-w-[85%] p-4 rounded-2xl text-sm ${
                    msg.role === 'user' 
                    ? 'bg-nafdac-green text-white rounded-tr-none' 
                    : 'bg-white border border-gray-100 text-gray-800 rounded-tl-none shadow-sm'
                  }`}>
                    {msg.text || (isLoading && idx === messages.length - 1 ? <Loader2 className="w-4 h-4 animate-spin" /> : null)}
                  </div>
                </div>
              ))
            )}
            {isLoading && messages[messages.length - 1]?.role === 'user' && (
              <div className="flex justify-start">
                <div className="bg-white border border-gray-100 p-4 rounded-2xl rounded-tl-none shadow-sm">
                  <Loader2 className="w-4 h-4 animate-spin text-nafdac-green" />
                </div>
              </div>
            )}
          </div>

          {/* Input Interface */}
          <div className="p-4 border-t border-gray-100 bg-white">
            <form 
              onSubmit={(e) => { e.preventDefault(); handleSend(); }}
              className="relative"
            >
              <input 
                type="text" 
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Type your message..."
                disabled={isLoading}
                className="w-full px-4 py-3 bg-gray-100 border-none rounded-2xl text-sm focus:ring-2 focus:ring-nafdac-green/20 pr-12"
              />
              <button 
                type="submit"
                disabled={isLoading || !input.trim()}
                className="absolute right-2 top-1/2 -translate-y-1/2 p-2 text-nafdac-green disabled:opacity-30 transition-all hover:scale-110"
              >
                <Send className="w-5 h-5" />
              </button>
            </form>
          </div>
        </div>
      ) : (
        <button 
          onClick={() => setIsOpen(true)}
          className="w-16 h-16 nafdac-gradient text-white rounded-full shadow-2xl flex items-center justify-center hover:scale-110 transition-transform active:scale-95 group relative"
        >
          <MessageSquare className="w-8 h-8" />
          <span className="absolute -top-1 -right-1 bg-red-500 w-5 h-5 rounded-full text-[10px] flex items-center justify-center font-bold border-2 border-white">1</span>
          <div className="absolute right-20 bg-white text-nafdac-green px-4 py-2 rounded-xl text-xs font-bold shadow-xl border border-gray-100 whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity">
            Need Regulatory Help?
          </div>
        </button>
      )}
    </div>
  );
};

export default AIHelper;
