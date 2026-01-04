
import React, { useState, useEffect } from 'react';
import { NotebookItem } from '../types';
import { geminiService } from '../services/geminiService';
import AudioPlayerButton from './AudioPlayerButton';

interface StoryModeProps {
  items: NotebookItem[];
  onBack: () => void;
  targetLang: string;
  nativeLang: string;
}

const StoryMode: React.FC<StoryModeProps> = ({ items, onBack, targetLang, nativeLang }) => {
  const [story, setStory] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const generateStory = async () => {
    if (items.length === 0) return;
    setLoading(true);
    try {
      // Pick up to 5 random words
      const shuffled = [...items].sort(() => 0.5 - Math.random());
      const selected = shuffled.slice(0, 5).map(i => i.term);
      const text = await geminiService.generateStory(selected, targetLang, nativeLang);
      setStory(text);
    } catch (e) {
      console.error(e);
      setStory("Couldn't generate a story right now. Try again later!");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    generateStory();
  }, []);

  return (
    <div className="flex flex-col gap-6 animate-slide-in">
      <div className="flex items-center justify-between">
        <button onClick={onBack} className="text-slate-500 font-bold flex items-center gap-1">
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 19l-7-7 7-7"></path></svg>
          Back
        </button>
        <h2 className="text-xl font-outfit font-black text-indigo-600 uppercase tracking-tighter">Story Spinner</h2>
      </div>

      <div className="bg-emerald-50 rounded-3xl p-6 border-2 border-emerald-100 shadow-sm min-h-[300px] flex flex-col">
        {loading ? (
          <div className="flex-1 flex flex-col items-center justify-center gap-4 py-20">
            <div className="w-12 h-12 border-4 border-emerald-200 border-t-emerald-600 rounded-full animate-spin"></div>
            <p className="text-emerald-700 font-bold">Spinning a yarn...</p>
          </div>
        ) : story ? (
          <div className="flex flex-col gap-4">
             <div className="flex justify-end">
                <AudioPlayerButton text={story.split('\n')[0]} size="small" />
             </div>
             <div className="prose prose-slate prose-sm text-emerald-900 leading-relaxed font-medium whitespace-pre-wrap">
               {story}
             </div>
          </div>
        ) : (
          <p className="text-slate-400 text-center py-20">No story yet.</p>
        )}
      </div>

      <button 
        onClick={generateStory}
        disabled={loading}
        className="w-full bg-emerald-500 hover:bg-emerald-600 disabled:opacity-50 text-white rounded-2xl py-4 font-bold text-lg shadow-lg shadow-emerald-100 transition-all active:scale-[0.98]"
      >
        Spin Another One!
      </button>

      <div className="bg-white rounded-2xl p-4 border border-slate-100">
        <h4 className="text-xs font-black text-slate-400 uppercase tracking-widest mb-3">Words Featured</h4>
        <div className="flex flex-wrap gap-2">
          {items.slice(0, 5).map((item, idx) => (
            <span key={idx} className="bg-slate-100 text-slate-600 text-xs font-bold px-3 py-1.5 rounded-full">
              {item.term}
            </span>
          ))}
          {items.length > 5 && <span className="text-slate-300 text-xs font-bold self-center">+{items.length - 5} more</span>}
        </div>
      </div>
    </div>
  );
};

export default StoryMode;
