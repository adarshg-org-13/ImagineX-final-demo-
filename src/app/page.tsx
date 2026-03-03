'use client';

import React, { useState, useEffect, useRef } from 'react';
import Sidebar from '../../Components/Sidebar';
import SignIn from '../../Components/Signin';
import Topbar from '../../Components/Topbar';
import Settings from '../../Components/Settings';
import PromptCard from '../../Components/PromptCard';

type Message = {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  attachments?: string[];
  model?: string;
  isImage?: boolean;
};

type ModelType = 'basic' | 'advanced' | 'pro';

export default function Page() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [activeTab, setActiveTab] = useState('dashboard');
  const [isLoading, setIsLoading] = useState(true);
  
  // App State
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);
  const [isSettingsOpen, setIsSettingsOpen] = useState(false);
  
  // Theme State
  const [isDark, setIsDark] = useState(false);

  // Initialize theme
  useEffect(() => {
    // Check localStorage or system preference
    const savedTheme = localStorage.getItem('theme');
    const systemPrefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    
    if (savedTheme === 'dark' || (!savedTheme && systemPrefersDark)) {
      setIsDark(true);
      document.documentElement.classList.add('dark');
    } else {
      setIsDark(false);
      document.documentElement.classList.remove('dark');
    }
  }, []);

  const toggleTheme = () => {
    const newIsDark = !isDark;
    setIsDark(newIsDark);
    
    if (newIsDark) {
      document.documentElement.classList.add('dark');
      localStorage.setItem('theme', 'dark');
    } else {
      document.documentElement.classList.remove('dark');
      localStorage.setItem('theme', 'light');
    }
  };
  
  // Settings State
  const [systemPrompt, setSystemPrompt] = useState('');
  const [temperature, setTemperature] = useState(0.7);

  // Chat State
  const [messages, setMessages] = useState<Message[]>([]);
  const [history, setHistory] = useState<string[]>([]);
  const [inputValue, setInputValue] = useState('');
  const [selectedModel, setSelectedModel] = useState<ModelType>('basic');
  const [isPremium, setIsPremium] = useState(false);
  const [attachments, setAttachments] = useState<string[]>([]);
  const [isModelMenuOpen, setIsModelMenuOpen] = useState(false);
  const [isGenerating, setIsGenerating] = useState(false);
  const [currentChatId, setCurrentChatId] = useState<string | null>(null);
  
  const fileInputRef = useRef<HTMLInputElement>(null);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  // Check auth on mount
  useEffect(() => {
    const signedIn = localStorage.getItem('imaginex_signed_in');
    if (signedIn === 'true') {
      setIsAuthenticated(true);
    }
    
    // Load history from local storage if available
    const savedHistory = localStorage.getItem('imaginex_history');
    if (savedHistory) {
      setHistory(JSON.parse(savedHistory));
    }

    setIsLoading(false);
  }, []);

  // Auto-scroll to bottom
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isGenerating]);

  const handleLogin = () => {
    localStorage.setItem('imaginex_signed_in', 'true');
    setIsAuthenticated(true);
  };

  const handleLogout = () => {
    localStorage.removeItem('imaginex_signed_in');
    setIsAuthenticated(false);
    setMessages([]);
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (files && files[0]) {
      const reader = new FileReader();
      reader.onload = (event) => {
        if (event.target?.result) {
          setAttachments(prev => [...prev, event.target!.result as string]);
        }
      };
      reader.readAsDataURL(files[0]);
    }
  };

  const handleSendMessage = () => {
    if ((!inputValue.trim() && attachments.length === 0) || isGenerating) return;

    // Handle History: Only add if it's a new chat session
    if (inputValue.trim() && !currentChatId) {
      const newChatId = Date.now().toString();
      setCurrentChatId(newChatId);
      
      // Add truncated title to history
      const title = inputValue.trim().length > 30 
        ? inputValue.trim().substring(0, 30) + '...' 
        : inputValue.trim();
        
      const newHistory = [title, ...history].slice(0, 10); // Keep last 10
      setHistory(newHistory);
      localStorage.setItem('imaginex_history', JSON.stringify(newHistory));
    }

    const newMessage: Message = {
      id: Date.now().toString(),
      role: 'user',
      content: inputValue,
      attachments: [...attachments],
      model: selectedModel
    };

    setMessages(prev => [...prev, newMessage]);
    setInputValue('');
    setAttachments([]);
    setIsGenerating(true);

    // Mock AI Image Generation Response
    setTimeout(() => {
      const responseMessage: Message = {
        id: (Date.now() + 1).toString(),
        role: 'assistant',
        content: `Here is the generated image based on your prompt: "${newMessage.content}"`,
        model: selectedModel,
        isImage: true,
        attachments: [`https://picsum.photos/seed/${encodeURIComponent(newMessage.content)}/800/600`]
      };
      setMessages(prev => [...prev, responseMessage]);
      setIsGenerating(false);
    }, 2000);
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };

  const handleNewChat = () => {
    setMessages([]);
    setInputValue('');
    setAttachments([]);
    setIsGenerating(false);
    setCurrentChatId(null); // Reset chat session
  };

  const handleDownload = (url: string) => {
    const link = document.createElement('a');
    link.href = url;
    link.download = `imaginex-${Date.now()}.jpg`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  if (isLoading) {
    return <div className="min-h-screen flex items-center justify-center bg-gray-50 dark:bg-[#09090b] text-gray-900 dark:text-white">Loading...</div>;
  }

  if (!isAuthenticated) {
    return <SignIn onLogin={handleLogin} />;
  }

  return (
    <div className="flex h-[100dvh] bg-white dark:bg-[#09090b] font-sans text-gray-900 dark:text-zinc-100 overflow-hidden transition-colors duration-300">
      <Sidebar 
        onLogout={handleLogout} 
        activeTab={activeTab} 
        onTabChange={(tab) => {
          if (tab === 'settings') setIsSettingsOpen(true);
          else setActiveTab(tab);
        }}
        isOpen={isSidebarOpen}
        onNewChat={handleNewChat}
        history={history}
      />
      
      <div className="flex-1 flex flex-col min-w-0 h-full relative">
        <Topbar 
          onToggleSidebar={() => setIsSidebarOpen(!isSidebarOpen)}
          onLogout={handleLogout}
          onOpenSettings={() => setIsSettingsOpen(true)}
          isDark={isDark}
          toggleTheme={toggleTheme}
        />
        
        {/* Chat Area */}
        <main className="flex-1 overflow-y-auto p-4 md:p-8 scroll-smooth">
          <div className="max-w-3xl mx-auto space-y-6">
            {messages.length === 0 ? (
              <div className="text-center mt-20 md:mt-32 space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-700">
                <h1 className="text-4xl md:text-5xl font-bold tracking-tight">
                  <span className="text-gray-900 dark:text-white">Imagine</span><span className="text-blue-600 dark:text-green-500">X</span>
                </h1>
                <h2 className="text-xl text-gray-500 dark:text-zinc-400 font-medium">Bring your imaginations into reality</h2>
              </div>
            ) : (
              messages.map((msg) => (
                <div key={msg.id} className={`flex gap-4 ${msg.role === 'user' ? 'justify-end' : 'justify-start'} animate-in fade-in slide-in-from-bottom-2`}>
                  {msg.role === 'assistant' && (
                    <div className="w-8 h-8 rounded-lg bg-blue-600 dark:bg-green-600 flex items-center justify-center text-white font-bold shrink-0 mt-1 shadow-md">
                      I
                    </div>
                  )}
                  
                  <div className={`max-w-[85%] md:max-w-[75%] space-y-2 ${msg.role === 'user' ? 'items-end flex flex-col' : ''}`}>
                    {msg.attachments && msg.attachments.length > 0 && (
                      <div className="flex gap-2 flex-wrap justify-end">
                        {msg.attachments.map((att, idx) => (
                          <div key={idx} className="relative group rounded-lg overflow-hidden transition-transform hover:scale-[1.01] duration-300">
                            <img src={att} alt="attachment" className="h-64 w-auto object-cover shadow-md" />
                            {msg.isImage && (
                              <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                                <button 
                                  onClick={() => handleDownload(att)}
                                  className="p-2 bg-white/20 backdrop-blur-md rounded-full text-white hover:bg-white/30 transition-all hover:scale-110 active:scale-95"
                                  title="Download"
                                >
                                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2}>
                                    <path strokeLinecap="round" strokeLinejoin="round" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
                                  </svg>
                                </button>
                              </div>
                            )}
                          </div>
                        ))}
                      </div>
                    )}
                    {!msg.isImage && (
                      <div className={`p-4 rounded-2xl shadow-sm ${
                        msg.role === 'user' 
                          ? 'bg-gray-100 dark:bg-zinc-800 text-gray-900 dark:text-zinc-100 rounded-tr-sm' 
                          : 'bg-white dark:bg-[#18181b] border border-gray-100 dark:border-zinc-800 text-gray-800 dark:text-zinc-200 rounded-tl-sm'
                      }`}>
                        <p className="whitespace-pre-wrap leading-relaxed">{msg.content}</p>
                      </div>
                    )}
                    {msg.role === 'assistant' && (
                      <div className="flex items-center gap-2 text-xs text-gray-400 pl-1">
                        <span>{msg.model === 'pro' ? '⚡ Pro Model' : msg.model === 'advanced' ? '🚀 Advanced' : '✨ Basic'}</span>
                      </div>
                    )}
                  </div>

                  {msg.role === 'user' && (
                     <div className="w-8 h-8 rounded-lg bg-gray-200 dark:bg-zinc-800 flex items-center justify-center text-gray-600 dark:text-zinc-400 font-bold shrink-0 mt-1">
                       U
                     </div>
                  )}
                </div>
              ))
            )}
            {isGenerating && (
              <div className="flex gap-4 justify-start animate-pulse">
                <div className="w-8 h-8 rounded-lg bg-blue-600 dark:bg-green-600 flex items-center justify-center text-white font-bold shrink-0 mt-1 opacity-50">I</div>
                <div className="bg-white dark:bg-[#18181b] border border-gray-100 dark:border-zinc-800 p-4 rounded-2xl rounded-tl-sm shadow-sm">
                  <div className="flex gap-1">
                    <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0ms' }}></div>
                    <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '150ms' }}></div>
                    <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '300ms' }}></div>
                  </div>
                </div>
              </div>
            )}
            <div ref={messagesEndRef} className="h-4" />
          </div>
        </main>

        {/* Input Area */}
        <div className="w-full bg-white dark:bg-[#09090b] border-t border-gray-100 dark:border-zinc-800 p-4 pb-6 pt-4 z-10">
          <div className="max-w-3xl mx-auto relative">
            {/* Attachments Preview */}
            {attachments.length > 0 && (
              <div className="flex gap-2 mb-3 overflow-x-auto py-2 px-1">
                {attachments.map((att, idx) => (
                  <div key={idx} className="relative group">
                    <img src={att} alt="preview" className="h-16 w-16 rounded-xl object-cover border border-gray-200 dark:border-zinc-700 shadow-sm" />
                    <button 
                      onClick={() => setAttachments(prev => prev.filter((_, i) => i !== idx))}
                      className="absolute -top-2 -right-2 bg-red-500 text-white rounded-full p-1 opacity-0 group-hover:opacity-100 transition-opacity shadow-md hover:scale-110 active:scale-95"
                    >
                      <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /></svg>
                    </button>
                  </div>
                ))}
              </div>
            )}

            <div className={`
              relative bg-white dark:bg-[#18181b] border transition-all duration-300 rounded-3xl shadow-xl
              ${isGenerating ? 'border-gray-200 dark:border-zinc-800 opacity-80' : 'border-gray-200 dark:border-zinc-700 hover:border-blue-300 dark:hover:border-green-600 focus-within:ring-2 focus-within:ring-blue-500/20 dark:focus-within:ring-green-500/20 focus-within:border-blue-500 dark:focus-within:border-green-500'}
            `}>
              {/* Model Selector Custom UI */}
              <div className="absolute top-[-40px] left-0">
                <div className="relative">
                  <button 
                    onClick={() => setIsModelMenuOpen(!isModelMenuOpen)}
                    className="flex items-center gap-2 px-3 py-1.5 bg-white dark:bg-[#18181b] border border-gray-200 dark:border-zinc-700 rounded-xl text-sm font-medium text-gray-700 dark:text-zinc-200 hover:bg-gray-50 dark:hover:bg-[#27272a] shadow-sm transition-all hover:scale-105 active:scale-95"
                  >
                    <span>{selectedModel === 'pro' ? '⚡ Pro Model' : selectedModel === 'advanced' ? '🚀 Advanced' : '✨ Basic Model'}</span>
                    <svg className={`w-4 h-4 text-gray-400 transition-transform ${isModelMenuOpen ? 'rotate-180' : ''}`} fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" /></svg>
                  </button>

                  {isModelMenuOpen && (
                    <>
                      <div className="fixed inset-0 z-10" onClick={() => setIsModelMenuOpen(false)}></div>
                      <div className="absolute bottom-full left-0 mb-2 w-56 bg-white dark:bg-[#18181b] rounded-xl shadow-xl border border-gray-100 dark:border-zinc-700 z-20 overflow-hidden animate-in fade-in zoom-in-95 duration-200">
                        <div className="p-1">
                          <button 
                            onClick={() => { setSelectedModel('basic'); setIsModelMenuOpen(false); }}
                            className={`w-full text-left px-3 py-2 rounded-lg text-sm flex items-center gap-2 transition-colors ${selectedModel === 'basic' ? 'bg-blue-50 dark:bg-green-900/20 text-blue-700 dark:text-green-400' : 'text-gray-700 dark:text-zinc-200 hover:bg-gray-50 dark:hover:bg-[#27272a]'}`}
                          >
                            <span className="text-lg">✨</span>
                            <div>
                              <p className="font-medium">Basic Model</p>
                              <p className="text-xs opacity-70">Fast & Efficient</p>
                            </div>
                          </button>
                          <button 
                            onClick={() => { setSelectedModel('advanced'); setIsModelMenuOpen(false); }}
                            className={`w-full text-left px-3 py-2 rounded-lg text-sm flex items-center gap-2 transition-colors ${selectedModel === 'advanced' ? 'bg-blue-50 dark:bg-green-900/20 text-blue-700 dark:text-green-400' : 'text-gray-700 dark:text-zinc-200 hover:bg-gray-50 dark:hover:bg-[#27272a]'}`}
                          >
                            <span className="text-lg">🚀</span>
                            <div>
                              <p className="font-medium">Advanced</p>
                              <p className="text-xs opacity-70">Complex Reasoning</p>
                            </div>
                          </button>
                          <button 
                            disabled={!isPremium}
                            onClick={() => { if(isPremium) { setSelectedModel('pro'); setIsModelMenuOpen(false); } }}
                            className={`w-full text-left px-3 py-2 rounded-lg text-sm flex items-center gap-2 transition-colors ${selectedModel === 'pro' ? 'bg-blue-50 dark:bg-green-900/20 text-blue-700 dark:text-green-400' : 'text-gray-700 dark:text-zinc-200 hover:bg-gray-50 dark:hover:bg-[#27272a]'} ${!isPremium && 'opacity-50 cursor-not-allowed'}`}
                          >
                            <span className="text-lg">⚡</span>
                            <div className="flex-1">
                              <div className="flex items-center justify-between">
                                <p className="font-medium">Pro Model</p>
                                {!isPremium && <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" /></svg>}
                              </div>
                              <p className="text-xs opacity-70">Best Performance</p>
                            </div>
                          </button>
                        </div>
                        {!isPremium && (
                          <div className="p-2 border-t border-gray-100 dark:border-zinc-700 bg-gray-50 dark:bg-[#27272a]">
                            <button 
                              onClick={() => setIsPremium(true)}
                              className="w-full py-1.5 bg-gradient-to-r from-amber-200 to-yellow-400 text-yellow-900 rounded-lg text-xs font-bold hover:shadow-sm transition-all hover:scale-105 active:scale-95"
                            >
                              Upgrade to Pro
                            </button>
                          </div>
                        )}
                      </div>
                    </>
                  )}
                </div>
              </div>

              <div className="flex items-end gap-2 p-3">
                <input 
                  type="file" 
                  ref={fileInputRef}
                  className="hidden" 
                  accept="image/*"
                  onChange={handleFileUpload}
                />
                <button 
                  onClick={() => fileInputRef.current?.click()}
                  className="p-2.5 text-gray-400 hover:text-gray-600 dark:hover:text-gray-300 hover:bg-gray-100 dark:hover:bg-[#27272a] rounded-xl transition-all shrink-0 hover:scale-110 active:scale-95"
                  title="Upload image"
                >
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M15.172 7l-6.586 6.586a2 2 0 102.828 2.828l6.414-6.586a4 4 0 00-5.656-5.656l-6.415 6.585a6 6 0 108.486 8.486L20.5 13" />
                  </svg>
                </button>
                
                <textarea
                  value={inputValue}
                  onChange={(e) => setInputValue(e.target.value)}
                  onKeyDown={handleKeyDown}
                  placeholder="Describe the image you want to generate..."
                  className="w-full max-h-32 bg-transparent border-none focus:ring-0 resize-none py-2.5 text-gray-800 dark:text-zinc-100 placeholder-gray-400 dark:placeholder-zinc-500"
                  rows={1}
                  style={{ minHeight: '44px' }}
                />

                <button 
                  onClick={handleSendMessage}
                  disabled={(!inputValue.trim() && attachments.length === 0) || isGenerating}
                  className={`p-2.5 rounded-xl transition-all shrink-0 ${
                    (inputValue.trim() || attachments.length > 0) && !isGenerating
                      ? 'bg-blue-600 dark:bg-green-600 text-white shadow-md hover:bg-blue-700 dark:hover:bg-green-700 hover:shadow-lg transform hover:-translate-y-0.5 hover:scale-105 active:scale-95' 
                      : 'bg-gray-100 dark:bg-zinc-700 text-gray-300 dark:text-zinc-500 cursor-not-allowed'
                  }`}
                >
                  {isGenerating ? (
                    <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                  ) : (
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
                    </svg>
                  )}
                </button>
              </div>
            </div>
            <p className="text-center text-xs text-gray-400 dark:text-zinc-500 mt-3">
              ImagineX can make mistakes. Consider checking important information.
            </p>
          </div>
        </div>
      </div>

      <Settings 
        isOpen={isSettingsOpen} 
        onClose={() => setIsSettingsOpen(false)}
        systemPrompt={systemPrompt}
        onSaveSystemPrompt={setSystemPrompt}
        temperature={temperature}
        onSaveTemperature={setTemperature}
      />
    </div>
  );
}
