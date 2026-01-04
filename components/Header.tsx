
import React from 'react';
import { ViewState } from '../types';

interface HeaderProps {
  view: ViewState;
  setView: (v: ViewState) => void;
}

const Header: React.FC<HeaderProps> = ({ view, setView }) => {
  const showBack = view !== 'HOME' && view !== 'NOTEBOOK';

  return (
    <header className="px-4 py-4 flex items-center justify-between bg-white border-b border-slate-100">
      <div className="flex items-center gap-3">
        {showBack ? (
          <button 
            onClick={() => setView(view === 'SEARCH_RESULT' ? 'HOME' : 'NOTEBOOK')}
            className="p-2 -ml-2 rounded-full hover:bg-slate-100 transition-colors"
          >
            <svg className="w-6 h-6 text-slate-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M15 19l-7-7 7-7"></path>
            </svg>
          </button>
        ) : (
          <div className="w-8 h-8 bg-indigo-600 rounded-xl flex items-center justify-center text-white font-black">L</div>
        )}
        <h1 className="text-xl font-outfit font-extrabold text-slate-800 tracking-tight">LinguaPop</h1>
      </div>
      <div className="w-8"></div>
    </header>
  );
};

export default Header;
