import React from 'react';

const Footer: React.FC = () => {
  return (
    <footer className="w-full border-t border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 mt-auto">
      <div className="flex flex-col md:flex-row justify-between items-center px-12 py-8 space-y-4 md:space-y-0 max-w-screen-2xl mx-auto">
        <div className="text-slate-400 dark:text-slate-500 font-sans text-xs tracking-wide">
          © 2024 The Digital Jurist. Moroccan Legal AI Excellence.
        </div>
        <div className="flex space-x-8 text-slate-400 dark:text-slate-500 font-sans text-xs tracking-wide">
          <a className="hover:text-emerald-500 transition-colors" href="#">Legal Notice</a>
          <a className="hover:text-emerald-500 transition-colors" href="#">Privacy Policy</a>
          <a className="hover:text-emerald-500 transition-colors" href="#">Terms of Service</a>
          <a className="hover:text-emerald-500 transition-colors" href="#">Contact Support</a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
