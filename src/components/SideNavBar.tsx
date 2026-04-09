import React from 'react';

const SideNavBar: React.FC = () => {
  return (
    <aside className="hidden lg:flex flex-col h-[calc(100vh-80px)] w-72 fixed left-0 top-20 bg-slate-100 dark:bg-slate-900 border-r border-slate-200/50 dark:border-slate-800/50 p-6 space-y-4">
      <div className="flex items-center space-x-3 mb-6">
        <div className="w-10 h-10 rounded-lg bg-emerald-800 flex items-center justify-center">
          <span className="material-symbols-outlined text-white" style={{ fontVariationSettings: "'FILL' 1" }}>smart_toy</span>
        </div>
        <div>
          <h2 className="text-xl font-serif text-emerald-800 dark:text-emerald-400">AI Jurist</h2>
          <p className="text-[10px] uppercase tracking-widest text-slate-500 font-bold">Powered by Llama 3</p>
        </div>
      </div>
      <button className="w-full py-3 px-4 bg-primary text-white rounded-lg font-medium flex items-center justify-center space-x-2 hover:translate-x-1 transition-transform duration-200 active:scale-95">
        <span className="material-symbols-outlined">add_circle</span>
        <span>New Consultation</span>
      </button>
      <nav className="flex-1 space-y-2 py-4">
        <a className="flex items-center space-x-3 px-4 py-3 bg-white dark:bg-slate-800 text-emerald-700 dark:text-emerald-300 shadow-sm rounded-lg font-sans text-sm font-medium hover:translate-x-1 transition-transform duration-200" href="#">
          <span className="material-symbols-outlined">smart_toy</span>
          <span>Legal Assistant</span>
        </a>
        <a className="flex items-center space-x-3 px-4 py-3 text-slate-500 dark:text-slate-400 hover:bg-slate-200/50 dark:hover:bg-slate-800/50 rounded-lg font-sans text-sm font-medium hover:translate-x-1 transition-transform duration-200" href="#">
          <span className="material-symbols-outlined">gavel</span>
          <span>Case Research</span>
        </a>
        <a className="flex items-center space-x-3 px-4 py-3 text-slate-500 dark:text-slate-400 hover:bg-slate-200/50 dark:hover:bg-slate-800/50 rounded-lg font-sans text-sm font-medium hover:translate-x-1 transition-transform duration-200" href="#">
          <span className="material-symbols-outlined">description</span>
          <span>Document Draft</span>
        </a>
        <a className="flex items-center space-x-3 px-4 py-3 text-slate-500 dark:text-slate-400 hover:bg-slate-200/50 dark:hover:bg-slate-800/50 rounded-lg font-sans text-sm font-medium hover:translate-x-1 transition-transform duration-200" href="#">
          <span className="material-symbols-outlined">inventory_2</span>
          <span>Archive</span>
        </a>
      </nav>
      <div className="border-t border-slate-200 dark:border-slate-800 pt-4 space-y-2">
        <a className="flex items-center space-x-3 px-4 py-2 text-slate-500 font-sans text-sm hover:translate-x-1 transition-transform duration-200" href="#">
          <span className="material-symbols-outlined">settings</span>
          <span>Settings</span>
        </a>
        <a className="flex items-center space-x-3 px-4 py-2 text-slate-500 font-sans text-sm hover:translate-x-1 transition-transform duration-200" href="#">
          <span className="material-symbols-outlined">help_outline</span>
          <span>Legal Help</span>
        </a>
      </div>
    </aside>
  );
};

export default SideNavBar;
