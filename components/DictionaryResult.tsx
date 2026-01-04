
import React, { useState } from 'react';
import { DictionaryEntry } from '../types';
import { geminiService } from '../services/geminiService';
import AudioPlayerButton from './AudioPlayerButton';

interface DictionaryResultProps {
  entry: DictionaryEntry | null;
  loading: boolean;
  onSave: (entry: DictionaryEntry) => void;
  isSaved: boolean;
  onSearch: (term: string) => void;
  targetLang: string;
}

const DictionaryResult: React.FC<DictionaryResultProps> = ({ entry, loading, onSave, isSaved, onSearch, targetLang }) => {
  if (loading) {
    return (
      <div className="flex flex-col items-center justify-center py-20 gap-6">
        <div className="w-16 h-16 border-4 border-indigo-200 border-t-indigo-600 rounded-full animate-spin"></div>
        <p className="text-indigo-600 font-bold text-lg animate-pulse">Popping definitions...</p>
      </div>
    );
  }

  if (!entry) return null;

  return (
    <div className="flex flex-col gap-6 animate-slide-in pb-10">
      {/* Visual Header */}
      <div className="relative aspect-square w-full rounded-3xl overflow-hidden shadow-xl bg-slate-200">
        <img src={entry.imageUrl} alt={entry.term} className="w-full h-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent"></div>
        <div className="absolute bottom-6 left-6 right-6 flex items-end justify-between">
          <div>
            <h2 className="text-4xl font-outfit font-black text-white drop-shadow-lg mb-1">{entry.term}</h2>
            <div className="flex items-center gap-2">
              <AudioPlayerButton text={entry.term} />
            </div>
          </div>
          <button 
            onClick={() => onSave(entry)}
            disabled={isSaved}
            className={`p-4 rounded-2xl transition-all shadow-lg ${isSaved ? 'bg-emerald-500 text-white' : 'bg-white text-indigo-600 hover:scale-105 active:scale-95'}`}
          >
            {isSaved ? (
              <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd"></path></svg>
            ) : (
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M12 4v16m8-8H4"></path></svg>
            )}
          </button>
        </div>
      </div>

      {/* Definition Block */}
      <div className="bg-white rounded-3xl p-6 shadow-sm border border-slate-100">
        <h3 className="text-sm font-bold text-indigo-500 uppercase tracking-widest mb-2">Meaning</h3>
        <p className="text-xl font-semibold text-slate-800 leading-relaxed">{entry.definition}</p>
      </div>

      {/* Examples */}
      <div className="flex flex-col gap-3">
        <h3 className="text-sm font-bold text-indigo-500 uppercase tracking-widest px-1">How to use it</h3>
        {entry.examples.map((ex, idx) => (
          <div key={idx} className="bg-white rounded-2xl p-5 shadow-sm border border-slate-100 flex flex-col gap-2">
            <div className="flex items-start justify-between gap-2">
              <p className="text-slate-800 font-medium text-lg leading-tight">"{ex.original}"</p>
              <AudioPlayerButton text={ex.original} size="small" />
            </div>
            <div className="h-px bg-slate-100 w-full my-1"></div>
            <p className="text-slate-500 text-sm font-medium">{ex.translation}</p>
          </div>
        ))}
      </div>

      {/* Usage Note / Cultural Nuance */}
      <div className="bg-amber-50 rounded-3xl p-6 border-2 border-amber-100">
        <div className="flex items-center gap-2 mb-3">
          <div className="p-1.5 bg-amber-400 rounded-lg text-white">
            <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20"><path d="M11 3a1 1 0 10-2 0v1a1 1 0 102 0V3zM15.657 5.757a1 1 0 00-1.414-1.414l-.707.707a1 1 0 001.414 1.414l.707-.707zM18 10a1 1 0 01-1 1h-1a1 1 0 110-2h1a1 1 0 011 1zM5.05 6.464A1 1 0 106.464 5.05l-.707-.707a1 1 0 00-1.414 1.414l.707.707zM5 10a1 1 0 01-1 1H3a1 1 0 110-2h1a1 1 0 011 1zM8 16v-1a1 1 0 112 0v1a1 1 0 11-2 0zM13.536 14.95a1 1 0 010-1.414l.707-.707a1 1 0 011.414 1.414l-.707.707a1 1 0 01-1.414 0zM6.464 14.95a1 1 0 01-1.414 0l-.707-.707a1 1 0 011.414-1.414l.707.707a1 1 0 010 1.414z"></path></svg>
          </div>
          <h3 className="text-sm font-bold text-amber-700 uppercase tracking-widest">Insider Tip</h3>
        </div>
        <p className="text-amber-900 font-medium leading-relaxed italic">
          {entry.usageNote}
        </p>
      </div>

      {/* Search Again Section */}
      <div className="pt-4 border-t border-slate-200 mt-4">
        <p className="text-center text-slate-400 font-bold text-xs uppercase mb-4 tracking-widest">Keep learning</p>
        <div className="flex flex-col gap-2">
          <input 
            type="text" 
            placeholder="Next word?" 
            onKeyDown={(e) => {
              if (e.key === 'Enter') onSearch((e.target as HTMLInputElement).value);
            }}
            className="w-full bg-slate-100 border-none rounded-2xl py-3 px-6 font-semibold text-slate-600 focus:bg-white transition-all outline-none text-center"
          />
        </div>
      </div>
    </div>
  );
};

export default DictionaryResult;
