
import React, { useState } from 'react';
import { NotebookItem } from '../types';
import AudioPlayerButton from './AudioPlayerButton';

interface StudyModeProps {
  items: NotebookItem[];
  onBack: () => void;
  nativeLang: string;
}

const StudyMode: React.FC<StudyModeProps> = ({ items, onBack, nativeLang }) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isFlipped, setIsFlipped] = useState(false);

  const currentItem = items[currentIndex];

  const handleNext = () => {
    setIsFlipped(false);
    setTimeout(() => {
      setCurrentIndex((prev) => (prev + 1) % items.length);
    }, 150);
  };

  const handlePrev = () => {
    setIsFlipped(false);
    setTimeout(() => {
      setCurrentIndex((prev) => (prev - 1 + items.length) % items.length);
    }, 150);
  };

  return (
    <div className="flex flex-col gap-8 animate-slide-in h-full max-h-[600px]">
      <div className="flex items-center justify-between">
        <button onClick={onBack} className="text-slate-500 font-bold flex items-center gap-1">
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 19l-7-7 7-7"></path></svg>
          Back
        </button>
        <span className="text-xs font-black text-slate-400 uppercase tracking-widest">Flashcards: {currentIndex + 1} / {items.length}</span>
      </div>

      <div 
        className="perspective-1000 w-full flex-1 aspect-[3/4] cursor-pointer"
        onClick={() => setIsFlipped(!isFlipped)}
      >
        <div className={`relative w-full h-full transition-transform duration-500 preserve-3d ${isFlipped ? 'rotate-y-180' : ''}`}>
          
          {/* Front of card */}
          <div className="absolute inset-0 bg-white rounded-[32px] shadow-xl border border-slate-100 p-8 flex flex-col items-center justify-center gap-8 backface-hidden overflow-hidden">
            <div className="absolute top-0 left-0 w-full h-2 bg-indigo-500"></div>
            <div className="w-48 h-48 rounded-full overflow-hidden shadow-lg border-4 border-white ring-4 ring-indigo-50">
              <img src={currentItem.imageUrl} alt={currentItem.term} className="w-full h-full object-cover" />
            </div>
            <div className="text-center">
              <h3 className="text-4xl font-outfit font-black text-slate-800 mb-2">{currentItem.term}</h3>
              <p className="text-slate-400 font-bold text-xs uppercase tracking-widest">Tap to flip</p>
            </div>
          </div>

          {/* Back of card */}
          <div className="absolute inset-0 bg-indigo-600 rounded-[32px] shadow-xl p-8 flex flex-col backface-hidden rotate-y-180 overflow-y-auto">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-3xl font-outfit font-black text-white">{currentItem.term}</h3>
              <AudioPlayerButton text={currentItem.term} voice="Kore" />
            </div>
            
            <div className="flex flex-col gap-6">
              <div className="bg-white/10 rounded-2xl p-4 backdrop-blur-md">
                <p className="text-xs font-bold text-indigo-200 uppercase tracking-widest mb-1">Definition ({nativeLang})</p>
                <p className="text-white font-semibold leading-relaxed">{currentItem.definition}</p>
              </div>

              <div className="bg-white/10 rounded-2xl p-4 backdrop-blur-md">
                <p className="text-xs font-bold text-indigo-200 uppercase tracking-widest mb-1">Example</p>
                <p className="text-white font-medium italic mb-2 leading-relaxed">"{currentItem.examples[0].original}"</p>
                <p className="text-indigo-200 text-sm font-medium">{currentItem.examples[0].translation}</p>
              </div>
            </div>

            <div className="mt-auto pt-6 flex justify-center">
               <p className="text-indigo-200 font-bold text-xs uppercase tracking-widest">Tap to flip back</p>
            </div>
          </div>

        </div>
      </div>

      <div className="flex items-center justify-between gap-4">
        <button 
          onClick={(e) => { e.stopPropagation(); handlePrev(); }}
          className="flex-1 bg-white border border-slate-200 rounded-2xl py-4 flex items-center justify-center text-slate-600 font-bold shadow-sm active:scale-95 transition-all"
        >
          Previous
        </button>
        <button 
          onClick={(e) => { e.stopPropagation(); handleNext(); }}
          className="flex-1 bg-indigo-600 text-white rounded-2xl py-4 flex items-center justify-center font-bold shadow-lg shadow-indigo-100 active:scale-95 transition-all"
        >
          Next
        </button>
      </div>
    </div>
  );
};

export default StudyMode;
