import React from 'react';

interface SidebarProps {
  onLogout: () => void;
  activeTab: string;
  onTabChange: (tab: string) => void;
  isOpen: boolean;
  onNewChat: () => void;
  history?: string[];
}

export default function Sidebar({ onLogout, activeTab, onTabChange, isOpen, onNewChat, history = [] }: SidebarProps) {
  const menuItems = [
    { 
      name: 'Dashboard', 
      id: 'dashboard', 
      icon: (
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
        </svg>
      )
    },
    // ... other items
  ];

  return (
    <aside 
      className={`
        fixed inset-y-0 left-0 z-40 w-64 bg-gray-50 dark:bg-[#18181b] border-r border-gray-200 dark:border-zinc-800 
        transform transition-transform duration-300 ease-in-out flex flex-col h-full
        ${isOpen ? 'translate-x-0' : '-translate-x-full'} 
        md:relative md:translate-x-0
        ${!isOpen && 'md:hidden'}
      `}
    >
      <div className="p-4">
        <div className="flex items-center gap-2 mb-6 px-2">
          <div className="w-8 h-8 bg-blue-600 dark:bg-green-600 rounded-lg flex items-center justify-center text-white font-bold text-xl shadow-lg shadow-blue-600/20 dark:shadow-green-600/20">I</div>
          <span className="text-xl font-bold text-gray-900 dark:text-white">Imagine<span className="text-blue-600 dark:text-green-600">X</span></span>
        </div>

        <button 
          onClick={onNewChat} 
          className="w-full flex items-center gap-2 px-4 py-3 bg-white dark:bg-[#27272a] border border-gray-200 dark:border-zinc-700 text-gray-700 dark:text-zinc-200 rounded-xl hover:bg-gray-50 dark:hover:bg-[#3f3f46] hover:border-gray-300 dark:hover:border-zinc-600 transition-all shadow-sm group hover:scale-[1.02] active:scale-95"
        >
          <svg className="w-5 h-5 text-gray-500 dark:text-zinc-400 group-hover:text-blue-600 dark:group-hover:text-green-600 transition-colors" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M12 4v16m8-8H4" />
          </svg>
          <span className="font-medium">New Chat</span>
        </button>
      </div>

      <div className="px-6 pb-2">
        <p className="text-xs font-semibold text-gray-400 dark:text-zinc-500 uppercase tracking-wider">Recent</p>
      </div>

      <nav className="flex-1 px-4 space-y-1 overflow-y-auto scrollbar-hide">
        {history.length > 0 ? (
          history.map((item, i) => (
            <button key={i} className="w-full text-left px-4 py-3 text-sm text-gray-700 dark:text-zinc-300 hover:bg-gray-100 dark:hover:bg-[#27272a] rounded-xl transition-all truncate hover:translate-x-1">
              {item}
            </button>
          ))
        ) : (
          <div className="px-4 py-3 text-sm text-gray-400 dark:text-zinc-600 italic">
            No recent chats
          </div>
        )}
      </nav>

      <div className="p-4 border-t border-gray-200 dark:border-zinc-800 space-y-1">
        <button
          onClick={() => onTabChange('settings')}
          className="w-full flex items-center gap-3 px-4 py-3 text-sm font-medium text-gray-700 dark:text-zinc-300 rounded-xl hover:bg-gray-100 dark:hover:bg-[#27272a] transition-all hover:scale-[1.02] active:scale-95"
        >
          <svg className="w-5 h-5 text-gray-500 dark:text-zinc-400" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065zM15 12a3 3 0 11-6 0 3 3 0 016 0z" />
          </svg>
          Settings
        </button>
        <button
          onClick={onLogout}
          className="w-full flex items-center gap-3 px-4 py-3 text-sm font-medium text-red-600 dark:text-red-400 rounded-xl hover:bg-red-50 dark:hover:bg-red-900/20 transition-all hover:scale-[1.02] active:scale-95"
        >
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
          </svg>
          Logout
        </button>
      </div>
    </aside>
  );
}
