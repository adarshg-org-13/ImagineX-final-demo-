'use client';

import { useState, useEffect, useRef } from 'react';
import { useRouter } from 'next/navigation';

type ModelType = 'fast' | 'extended' | 'pro';
type Theme = 'light' | 'dark';

interface ChatItem {
  id: string;
  title: string;
}

export default function ImagineX() {
  const router = useRouter();
  const textareaRef = useRef<HTMLTextAreaElement>(null);
  
  // App States
  const [mounted, setMounted] = useState(false);
  const [theme, setTheme] = useState<Theme>('dark');
  const [prompt, setPrompt] = useState('');
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);
  const [activeChatId, setActiveChatId] = useState('1');
  
  // UI Popups
  const [showUserMenu, setShowUserMenu] = useState(false);
  const [showUploadPopup, setShowUploadPopup] = useState(false);
  const [showModelPopup, setShowModelPopup] = useState(false);
  
  // Logic States
  const [selectedModel, setSelectedModel] = useState<ModelType>('fast');
  const [submittedPrompt, setSubmittedPrompt] = useState<string | null>(null);

  // Initial History (Matching the highlight style you requested)
  const [history] = useState<ChatItem[]>([
    { id: '1', title: 'Sign-in to Prompt Page Transformation' },
    { id: '2', title: 'Stopping Localhost Processes in Ter...' },
    { id: '3', title: 'Motion Problem: Distance Calculation' },
    { id: '4', title: 'make a logo consisting of black and ...' },
    { id: '5', title: 'Using OpenRouter with VS Code Exte...' },
  ]);

  useEffect(() => {
    setMounted(true);
  }, []);

  // Auto-expand prompt bar height
  useEffect(() => {
    if (textareaRef.current) {
      textareaRef.current.style.height = 'auto';
      textareaRef.current.style.height = `${textareaRef.current.scrollHeight}px`;
    }
  }, [prompt]);

  const handleSend = () => {
    if (!prompt.trim()) return;
    setSubmittedPrompt(prompt);
    setPrompt('');
    setShowUploadPopup(false);
    setShowModelPopup(false);
  };

  if (!mounted) return null;

  // Theme Variables
  const isDark = theme === 'dark';
  const bgColor = isDark ? 'bg-[#0a0a0a]' : 'bg-[#ffffff]';
  const sidebarColor = isDark ? 'bg-[#0f0f0f]' : 'bg-[#f0f2f5]';
  const textColor = isDark ? 'text-[#e3e3e3]' : 'text-[#1f1f1f]';
  const borderColor = isDark ? 'border-white/5' : 'border-black/5';
  const cardBg = isDark ? 'bg-[#1a1a1a]' : 'bg-[#f9f9f9]';

  return (
    <div className={`flex h-screen w-full ${bgColor} ${textColor} overflow-hidden transition-colors duration-300`}>
      
      {/* Sidebar */}
      <aside 
        className={`${
          isSidebarOpen ? 'w-72' : 'w-0'
        } transition-all duration-300 ${sidebarColor} border-r ${borderColor} flex flex-col z-30 relative overflow-hidden`}
      >
        <div className="flex flex-col h-full min-w-[288px] p-4">
          <div className="flex items-center justify-between mb-6 px-2">
            <h1 className="text-2xl font-bold tracking-tight">
              <span className={isDark ? 'text-white' : 'text-black'}>Imagine</span>
              <span className="text-green-500">X</span>
            </h1>
          </div>
          
          <button 
            onClick={() => setSubmittedPrompt(null)}
            className={`w-full flex items-center gap-3 px-4 py-3 rounded-full ${isDark ? 'bg-[#1a1a1a] hover:bg-[#252525]' : 'bg-white hover:bg-gray-100 shadow-sm'} border ${borderColor} transition-all text-sm font-medium`}
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" /></svg>
            New Generation
          </button>

          {/* Clean Highlights for Current Chats */}
          <div className="flex-1 mt-8 overflow-y-auto space-y-1 custom-scrollbar">
            <p className="px-4 text-[11px] uppercase tracking-widest text-gray-500 font-bold mb-4">Recent Visions</p>
            {history.map((chat) => (
              <button
                key={chat.id}
                onClick={() => setActiveChatId(chat.id)}
                className={`w-[95%] mx-auto text-left px-4 py-2.5 rounded-full text-sm transition-all truncate block ${
                  activeChatId === chat.id 
                    ? (isDark ? 'bg-[#1a3a5f] text-blue-200 font-medium' : 'bg-blue-100 text-blue-700 font-medium')
                    : 'hover:bg-black/5 dark:hover:bg-white/5 text-gray-500 hover:text-current'
                }`}
              >
                {chat.title}
              </button>
            ))}
          </div>

          <div className="mt-auto pt-4 border-t border-white/10 space-y-2">
            <button 
              onClick={() => setTheme(isDark ? 'light' : 'dark')}
              className="w-full flex items-center gap-3 px-4 py-3 rounded-xl hover:bg-black/5 dark:hover:bg-white/5 text-sm transition-colors"
            >
              {isDark ? (
                <><svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364-6.364l-.707.707M6.343 17.657l-.707.707m12.728 0l-.707-.707M6.343 6.343l-.707-.707M16 12a4 4 0 11-8 0 4 4 0 018 0z" /></svg> Light Mode</>
              ) : (
                <><svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z" /></svg> Dark Mode</>
              )}
            </button>
            <button 
              onClick={() => router.push('/subscribe')}
              className="w-full flex items-center gap-3 px-4 py-3 rounded-xl hover:bg-blue-500/10 text-green-600 dark:text-blue-400 transition-all text-sm font-medium"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z" /></svg>
              Upgrade to Pro
            </button>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 flex flex-col relative z-10">
        
        {/* Top Header */}
        <header className="p-4 flex items-center justify-between">
          <button onClick={() => setIsSidebarOpen(!isSidebarOpen)} className="p-2.5 hover:bg-black/5 dark:hover:bg-white/10 rounded-full text-gray-500">
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" /></svg>
          </button>

          <div className="relative">
            <button 
              onClick={() => setShowUserMenu(!showUserMenu)}
              className="w-10 h-10 rounded-full border border-black/10 dark:border-white/10 hover:border-green-500 transition-all overflow-hidden bg-gradient-to-tr from-green-500 to-blue-500 flex items-center justify-center text-black font-bold text-xs"
            >
              IX
            </button>
            {showUserMenu && (
              <div className={`absolute right-0 mt-2 w-48 ${cardBg} border ${borderColor} rounded-xl shadow-2xl py-2 z-50`}>
                <div className="px-4 py-2 border-b border-white/5 mb-1">
                  <p className="text-[10px] text-gray-500 uppercase font-bold">Account</p>
                  <p className="text-sm font-medium truncate">User@ImagineX.ai</p>
                </div>
                <button className="w-full text-left px-4 py-2 text-sm hover:bg-black/5 dark:hover:bg-white/5">Settings</button>
                <button className="w-full text-left px-4 py-2 text-sm text-red-500 hover:bg-red-500/10">Sign Out</button>
              </div>
            )}
          </div>
        </header>

        {/* Dynamic Display Area */}
        <div className="flex-1 flex flex-col items-center justify-center p-6 pb-40">
          {submittedPrompt ? (
            <div className="max-w-3xl w-full animate-in fade-in slide-in-from-bottom-4 duration-500">
              <div className={`p-8 rounded-[32px] ${cardBg} border ${borderColor} shadow-sm`}>
                <p className="text-[10px] text-blue-500 uppercase tracking-[0.2em] font-bold mb-4">Prompt Vision</p>
                <h2 className="text-2xl md:text-4xl font-bold leading-tight">
                  {submittedPrompt}
                </h2>
                <div className="mt-8 flex items-center gap-3 text-xs text-gray-500">
                  <div className="px-3 py-1 rounded-full bg-blue-500/10 text-blue-600 font-bold uppercase tracking-widest">
                    {selectedModel} Mode
                  </div>
                  <span>• Rendering High Fidelity Assets</span>
                </div>
              </div>
            </div>
          ) : (
            <div className="text-center">
              <h2 className={`text-5xl font-bold mb-4 ${isDark ? 'bg-clip-text text-transparent bg-gradient-to-b from-white to-gray-600' : 'text-gray-900'}`}>
                What will you create?
              </h2>
              <p className="text-gray-500 max-w-md mx-auto text-lg">
                Describe your vision and let ImagineX bring it to life.
              </p>
            </div>
          )}
        </div>

        {/* Auto-Expanding Prompt Container */}
        <div className="fixed bottom-8 left-0 right-0 px-6 flex justify-center pointer-events-none">
          <div className={`w-full max-w-4xl transition-all duration-300 pointer-events-auto ${isSidebarOpen ? 'ml-72' : 'ml-0'}`}>
            <div className={`${cardBg} backdrop-blur-xl border ${borderColor} rounded-[28px] shadow-2xl p-2 focus-within:ring-2 focus-within:ring-green-500/20 transition-all`}>
              <div className="flex items-end gap-2 px-2 py-1">
                
                {/* Upload Button */}
                <div className="relative mb-1">
                  <button 
                    onClick={() => {setShowUploadPopup(!showUploadPopup); setShowModelPopup(false);}}
                    className={`p-3 rounded-full transition-all ${showUploadPopup ? 'bg-blue-500 text-black' : 'text-gray-400 hover:bg-black/5 dark:hover:bg-white/5'}`}
                  >
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" /></svg>
                  </button>
                  {showUploadPopup && (
                    <div className={`absolute bottom-16 left-0 w-64 p-4 ${cardBg} border ${borderColor} rounded-2xl shadow-2xl`}>
                      <p className="text-xs font-bold text-gray-500 uppercase mb-3">Add Images</p>
                      <div className="border-2 border-dashed border-gray-500/20 rounded-xl p-6 text-center hover:border-blue-500 transition-colors cursor-pointer">
                        <p className="text-xs text-gray-500">Drag reference photos here</p>
                      </div>
                    </div>
                  )}
                </div>

                {/* Auto-sizing Textarea with Larger/Bolder text */}
                <textarea
                  ref={textareaRef}
                  rows={1}
                  value={prompt}
                  onChange={(e) => setPrompt(e.target.value)}
                  placeholder="Describe what you want to generate..."
                  className="flex-1 bg-transparent border-none focus:ring-0 text-current placeholder-gray-500 py-3 px-2 resize-none outline-none text-lg font-semibold leading-normal max-h-[200px]"
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' && !e.shiftKey) {
                      e.preventDefault();
                      handleSend();
                    }
                  }}
                />
                
                {/* Gemini-Style Model Selector*/}
                <div className="relative mb-1">
                  <button 
                    onClick={() => {setShowModelPopup(!showModelPopup); setShowUploadPopup(false);}}
                    className={`flex items-center gap-2 px-4 py-2.5 rounded-full transition-all border ${borderColor} ${showModelPopup ? 'bg-blue-500 text-black' : 'text-gray-500 hover:bg-black/5 dark:hover:bg-white/5'}`}
                  >
                    <span className="text-xs font-bold uppercase tracking-wider">{selectedModel}</span>
                    <svg className={`w-4 h-4 transition-transform ${showModelPopup ? 'rotate-180' : ''}`} fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" /></svg>
                  </button>
                  
                  {showModelPopup && (
                    <div className={`absolute bottom-16 right-0 w-72 p-2 ${cardBg} border ${borderColor} rounded-2xl shadow-2xl animate-in fade-in slide-in-from-bottom-2`}>
                      <p className="px-4 py-3 text-xs font-bold text-gray-500 uppercase border-b border-white/5 mb-1">ImagineX Models</p>
                      {[
                        { id: 'fast', label: 'Fast', desc: 'Answers quickly • 10/day', icon: '' },
                        { id: 'extended', label: 'Extended', desc: 'Solves complex prompts • 5/day', icon: '' },
                        { id: 'pro', label: 'Pro', desc: 'Advanced 3.1 Pro Engine • Unlimited', icon: '' }
                      ].map((m) => (
                        <button 
                          key={m.id}
                          onClick={() => {setSelectedModel(m.id as ModelType); setShowModelPopup(false);}}
                          className={`w-full text-left p-3 rounded-xl transition-all flex items-center justify-between ${selectedModel === m.id ? (isDark ? 'bg-white/5' : 'bg-black/5') : 'hover:bg-black/5 dark:hover:bg-white/5'}`}
                        >
                          <div>
                            <p className="text-sm font-bold flex items-center gap-2">{m.icon} {m.label}</p>
                            <p className="text-[10px] text-gray-500 font-medium">{m.desc}</p>
                          </div>
                          {selectedModel === m.id && <div className="w-5 h-5 bg-blue-500 rounded-full flex items-center justify-center"><svg className="w-3 h-3 text-white" fill="currentColor" viewBox="0 0 20 20"><path d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"/></svg></div>}
                        </button>
                      ))}
                      <div className="p-2 mt-1 border-t border-white/5">
                         <button onClick={() => router.push('/subscribe')} className="w-full py-2 text-center text-xs font-bold text-blue-500 hover:bg-blue-500/10 rounded-lg transition-colors">Upgrade to ImagineX Plus</button>
                      </div>
                    </div>
                  )}
                </div>

                <button
                  onClick={handleSend}
                  disabled={!prompt.trim()}
                  className={`mb-1 p-3 rounded-full transition-all duration-300 ${
                    prompt.trim() 
                      ? 'bg-blue-500 text-black shadow-lg hover:scale-105' 
                      : (isDark ? 'bg-white/5 text-gray-700' : 'bg-black/5 text-gray-300')
                  }`}
                >
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" /></svg>
                </button>
              </div>
            </div>
            <p className="text-center text-[9px] text-gray-500 mt-4 font-bold">
              ImagineX is a AI which can make mistakes
            </p>
          </div>
        </div>
      </main>

      <style jsx global>{`
        @import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&display=swap');
        body { font-family: 'Inter', sans-serif; transition: background-color 0.3s ease; }
        
        .custom-scrollbar::-webkit-scrollbar { width: 4px; }
        .custom-scrollbar::-webkit-scrollbar-track { background: transparent; }
        .custom-scrollbar::-webkit-scrollbar-thumb { 
          background: rgba(128, 128, 128, 0.2); 
          border-radius: 10px; 
        }
        
        textarea {
          scrollbar-width: none;
          -ms-overflow-style: none;
        }
        textarea::-webkit-scrollbar { display: none; }
      `}</style>
    </div>
  );
}