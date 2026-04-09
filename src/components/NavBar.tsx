import React from 'react';
import { Link, useLocation } from 'react-router-dom';

const NavBar: React.FC = () => {
  const location = useLocation();
  const isLawyer = location.pathname.startsWith('/lawyer');

  return (
    <nav className="w-full top-0 sticky bg-slate-50 dark:bg-slate-950 shadow-sm dark:shadow-none z-50">
      <div className="flex justify-between items-center px-8 py-4 max-w-screen-2xl mx-auto">
        <Link to="/" className="text-2xl font-serif font-bold text-slate-900 dark:text-slate-50">
          The Digital Jurist
        </Link>
        <div className="hidden md:flex items-center space-x-8 font-serif text-lg tracking-tight">
          <Link
            to="/"
            className={`${!isLawyer ? 'text-emerald-700 dark:text-emerald-400 font-semibold border-b-2 border-emerald-700 dark:border-emerald-400 pb-1' : 'text-slate-600 dark:text-slate-400 hover:text-emerald-600 dark:hover:text-emerald-300 transition-colors'}`}
          >
            Home
          </Link>
          <a className="text-slate-600 dark:text-slate-400 hover:text-emerald-600 dark:hover:text-emerald-300 transition-colors" href="#">Students</a>
          <Link
            to="/lawyer"
            className={`${isLawyer ? 'text-emerald-700 dark:text-emerald-400 font-semibold border-b-2 border-emerald-700 dark:border-emerald-400 pb-1' : 'text-slate-600 dark:text-slate-400 hover:text-emerald-600 dark:hover:text-emerald-300 transition-colors'}`}
          >
            Lawyer
          </Link>
          <a className="text-slate-600 dark:text-slate-400 hover:text-emerald-600 dark:hover:text-emerald-300 transition-colors" href="#">Media Hub</a>
        </div>
        <div className="flex items-center space-x-4">
          <button className="p-2 hover:bg-slate-100 dark:hover:bg-slate-800 transition-all rounded-full">
            <span className="material-symbols-outlined">account_balance_wallet</span>
          </button>
          <button className="p-2 hover:bg-slate-100 dark:hover:bg-slate-800 transition-all rounded-full">
            <span className="material-symbols-outlined">notifications</span>
          </button>
          <div className="w-10 h-10 rounded-full overflow-hidden border border-outline-variant/20">
            <img
              alt="User profile avatar"
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuBaE-ZilWty9o5A-RlGDJ9t_L2X0W1-SM-zPBQZJSRuOHfe4oPAovQ25s8jYt33DSJ3tBS1dqqFfuU1-mfEXSH4i0Ekf5o850_WVL8LogxdKorPjmn2xmIPTrMp4B1Qe8DRqtEL9LvdU3udJeJiar0NIzeHUdc-ndhgdbl0ALhazLS22wMvY6YztuNsg3-df8Nz8wCSHLnU7KZ5vjT6seqmp4pB1lMh207QOxQ0I2_tZM4W7Amty1PbLLImwefFN2gw4XDbySNn3mI"
            />
          </div>
        </div>
      </div>
    </nav>
  );
};

export default NavBar;
