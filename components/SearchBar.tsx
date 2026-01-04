
import React, { useState } from 'react';

interface SearchBarProps {
  onSearch: (term: string) => void;
  targetLang: string;
}

const SearchBar: React.FC<SearchBarProps> = ({ onSearch, targetLang }) => {
  const [input, setInput] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (input.trim()) onSearch(input);
  };

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-2">
      <div className="relative group">
        <input 
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder={`Type a word in ${targetLang}...`}
          className="w-full bg-white border-2 border-slate-100 rounded-2xl py-4 pl-12 pr-4 text-lg font-semibold text-slate-700 shadow-sm focus:border-indigo-500 focus:ring-0 transition-all outline-none"
        />
        <svg 
          className="absolute left-4 top-1/2 -translate-y-1/2 w-6 h-6 text-slate-400 group-focus-within:text-indigo-500 transition-colors"
          fill="none" stroke="currentColor" viewBox="0 0 24 24"
        >
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"></path>
        </svg>
      </div>
      <button 
        type="submit"
        disabled={!input.trim()}
        className="w-full bg-indigo-600 hover:bg-indigo-700 disabled:opacity-50 text-white rounded-2xl py-4 font-bold text-lg shadow-lg shadow-indigo-200 active:scale-[0.98] transition-all"
      >
        Pop it!
      </button>
    </form>
  );
};

export default SearchBar;
