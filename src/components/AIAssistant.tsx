
import React, { useState, useRef, useEffect } from 'react';
import { X, Send, Bot } from 'lucide-react';
import { chatWithGemini } from '../services/geminiService';
import { parse } from 'marked';

interface AIAssistantProps {
  isOpen: boolean;
  onClose: () => void;
}

interface Message {
  role: 'user' | 'model';
  text: string;
}

export const AIAssistant: React.FC<AIAssistantProps> = ({ isOpen, onClose }) => {
  const [messages, setMessages] = useState<Message[]>([
    { role: 'model', text: '您好！我是势能智囊AI。关于产品搭配、制度细节或销售话术，随时问我！' }
  ]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    if (isOpen) {
      scrollToBottom();
    }
  }, [messages, isOpen]);

  // Auto-resize textarea
  useEffect(() => {
    if (textareaRef.current) {
      textareaRef.current.style.height = 'auto';
      textareaRef.current.style.height = Math.min(textareaRef.current.scrollHeight, 120) + 'px';
    }
  }, [input]);

  const handleSend = async () => {
    if (!input.trim() || isLoading) return;

    const userMsg = input;
    setInput('');
    
    // 1. Add User Message to State
    setMessages(prev => [...prev, { role: 'user', text: userMsg }]);
    setIsLoading(true);

    // Reset height
    if (textareaRef.current) {
      textareaRef.current.style.height = 'auto';
    }

    try {
      // Prepare history for API
      // Note: 'messages' here is the state at the beginning of the render cycle, 
      // so it excludes the 'userMsg' we just set via setMessages (which is async).
      // This is actually what we want for the 'history' parameter of the API, 
      // as the 'userMsg' is passed as the new message argument.
      const history = messages.map(m => ({
        role: m.role,
        parts: [{ text: m.text }]
      }));

      const responseText = await chatWithGemini(history, userMsg);
      
      // 2. Add AI Response to State
      setMessages(prev => [...prev, { role: 'model', text: responseText || "抱歉，智囊助手暂时掉线了，请稍后再试。" }]);
    } catch (error) {
      console.error("Chat Error:", error);
      setMessages(prev => [...prev, { role: 'model', text: "发生错误，请检查网络连接。" }]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  // Helper to safely render markdown
  const renderMarkdown = (text: string) => {
    try {
      // marked.parse returns string | Promise<string>. In sync mode it's string.
      const html = parse(text) as string;
      return { __html: html };
    } catch (e) {
      return { __html: text };
    }
  };

  return (
    <>
      {/* Overlay Backdrop */}
      <div 
        className={`fixed inset-0 bg-black/40 backdrop-blur-sm z-[100] transition-opacity duration-300 ${isOpen ? 'opacity-100' : 'opacity-0 pointer-events-none'}`}
        onClick={onClose}
      />

      {/* Chat Window */}
      <div className={`fixed bottom-0 left-0 right-0 md:left-auto md:right-6 md:bottom-20 md:w-96 md:rounded-2xl w-full h-[85vh] md:h-[600px] bg-white rounded-t-2xl shadow-2xl flex flex-col z-[100] transition-transform duration-300 transform ${isOpen ? 'translate-y-0' : 'translate-y-full'}`}>
        {/* Header */}
        <div className="bg-pmBlue text-white p-4 rounded-t-2xl flex justify-between items-center shrink-0">
          <div className="flex items-center gap-2">
            <Bot className="w-5 h-5 text-pmGold" />
            <span className="font-bold">会员智囊助手</span>
          </div>
          <button onClick={onClose} className="hover:bg-white/20 p-1 rounded-full transition-colors">
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Messages */}
        <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-gray-50">
          {messages.map((msg, idx) => (
            <div key={idx} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
              <div className={`max-w-[85%] p-3 rounded-2xl text-sm leading-relaxed shadow-sm ${
                msg.role === 'user' 
                  ? 'bg-pmBlue text-white rounded-tr-none' 
                  : 'bg-white border border-gray-200 text-gray-800 rounded-tl-none'
              }`}>
                {msg.role === 'user' ? (
                  <div className="whitespace-pre-wrap">{msg.text}</div>
                ) : (
                  <div 
                    className="markdown-body prose prose-sm max-w-none prose-p:my-1 prose-headings:my-2 prose-ul:my-1 prose-li:my-0"
                    dangerouslySetInnerHTML={renderMarkdown(msg.text)} 
                  />
                )}
              </div>
            </div>
          ))}
          {isLoading && (
            <div className="flex justify-start">
              <div className="bg-white border border-gray-200 p-3 rounded-2xl rounded-tl-none shadow-sm flex items-center gap-2">
                <div className="w-2 h-2 bg-pmGold rounded-full animate-bounce"></div>
                <div className="w-2 h-2 bg-pmGold rounded-full animate-bounce delay-100"></div>
                <div className="w-2 h-2 bg-pmGold rounded-full animate-bounce delay-200"></div>
              </div>
            </div>
          )}
          <div ref={messagesEndRef} />
        </div>

        {/* Input */}
        <div className="p-3 border-t bg-white pb-safe shrink-0">
          <div className="flex gap-2 items-end">
            <textarea
              ref={textareaRef}
              rows={1}
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={handleKeyDown}
              placeholder="询问产品搭配或制度问题..."
              className="flex-1 px-4 py-3 border border-gray-300 rounded-2xl focus:outline-none focus:ring-2 focus:ring-pmBlue/50 text-sm bg-gray-50 resize-none max-h-32 overflow-y-auto"
              style={{ minHeight: '44px' }}
            />
            <button 
              onClick={handleSend}
              disabled={isLoading || !input.trim()}
              className="p-3 bg-pmGold text-white rounded-full hover:bg-yellow-600 disabled:opacity-50 transition-colors shadow-sm mb-[1px]"
            >
              <Send className="w-5 h-5" />
            </button>
          </div>
        </div>
      </div>
      
      {/* Custom Styles for Markdown */}
      <style>{`
        .markdown-body ul { list-style-type: disc; padding-left: 1.25em; }
        .markdown-body ol { list-style-type: decimal; padding-left: 1.25em; }
        .markdown-body strong { font-weight: 700; color: #0A2540; }
        .markdown-body p { margin-bottom: 0.5em; }
        .markdown-body p:last-child { margin-bottom: 0; }
        .markdown-body h1, .markdown-body h2, .markdown-body h3 { font-weight: 700; color: #0A2540; margin-top: 0.5em; margin-bottom: 0.25em; }
        .markdown-body a { color: #D4AF37; text-decoration: underline; }
      `}</style>
    </>
  );
};
