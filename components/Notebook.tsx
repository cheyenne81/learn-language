
import React from 'react';
import { NotebookItem } from '../types';

interface NotebookProps {
  items: NotebookItem[];
  onRemove: (id: string) => void;
  onView: (entry: NotebookItem) => void;
  onStudy: () => void;
  onStory: () => void;
}

const Notebook: React.FC<NotebookProps> = ({ items, onRemove, onView, onStudy, onStory }) => {
  if (items.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-20 text-center animate-slide-in">
        <div className="w-24 h-24 bg-slate-100 rounded-full flex items-center justify-center text-slate-300 mb-6">
          <svg className="w-12 h-12" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253"></path></svg>
        </div>
        <h3 className="text-xl font-bold text-slate-800 mb-2">Your Notebook is empty</h3>
        <p className="text-slate-500 max-w-[200px]">Look up some words and save them to your collection!</p>
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-6 animate-slide-in">
      <div className="flex items-center justify-between mt-4">
        <h2 className="text-2xl font-outfit font-black text-slate-800">My Collection</h2>
        <span className="bg-indigo-100 text-indigo-600 text-xs font-black px-3 py-1 rounded-full uppercase">{items.length} Items</span>
      </div>

      <div className="grid grid-cols-2 gap-4">
        <button 
          onClick={onStudy}
          className="bg-indigo-600 text-white rounded-2xl p-4 flex flex-col items-center gap-2 shadow-lg shadow-indigo-100 hover:bg-indigo-700 transition-all"
        >
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10"></path></svg>
          <span className="font-bold text-sm">Study Mode</span>
        </button>
        <button 
          onClick={onStory}
          className="bg-emerald-500 text-white rounded-2xl p-4 flex flex-col items-center gap-2 shadow-lg shadow-emerald-100 hover:bg-emerald-600 transition-all"
        >
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M11 5.882V19.24a1.76 1.76 0 01-3.417.592l-2.147-6.15M18 13a3 3 0 100-6M5.436 13.683A4.001 4.001 0 017 6h1.832c4.1 0 7.625-1.234 9.168-3v14c-1.543-1.766-5.067-3-9.168-3H7a3.988 3.988 0 01-1.564-.317z"></path></svg>
          <span className="font-bold text-sm">Story Mode</span>
        </button>
      </div>

      <div className="flex flex-col gap-3">
        {items.map((item) => (
          <div 
            key={item.id}
            onClick={() => onView(item)}
            className="group bg-white rounded-2xl p-4 shadow-sm border border-slate-100 flex items-center gap-4 active:scale-[0.98] transition-all cursor-pointer"
          >
            <div className="w-14 h-14 rounded-xl overflow-hidden bg-slate-100 shrink-0">
              <img src={item.imageUrl} alt={item.term} className="w-full h-full object-cover" />
            </div>
            <div className="flex-1 min-w-0">
              <h4 className="font-bold text-slate-800 truncate">{item.term}</h4>
              <p className="text-sm text-slate-500 truncate">{item.definition}</p>
            </div>
            <button 
              onClick={(e) => {
                e.stopPropagation();
                onRemove(item.id);
              }}
              className="p-2 text-slate-300 hover:text-red-500 transition-colors"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"></path></svg>
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Notebook;
