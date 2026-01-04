
import React, { useState, useEffect, useCallback } from 'react';
import { ViewState, Language, DictionaryEntry, NotebookItem } from './types';
import { LANGUAGES } from './constants';
import { geminiService } from './services/geminiService';
import Header from './components/Header';
import SearchBar from './components/SearchBar';
import DictionaryResult from './components/DictionaryResult';
import Notebook from './components/Notebook';
import StudyMode from './components/StudyMode';
import StoryMode from './components/StoryMode';

const App: React.FC = () => {
  const [view, setView] = useState<ViewState>('HOME');
  const [nativeLang, setNativeLang] = useState<Language>(LANGUAGES[0]);
  const [targetLang, setTargetLang] = useState<Language>(LANGUAGES[2]); // Spanish default
  const [searchEntry, setSearchEntry] = useState<DictionaryEntry | null>(null);
  const [loading, setLoading] = useState(false);
  const [notebook, setNotebook] = useState<NotebookItem[]>([]);

  // Load notebook from localstorage
  useEffect(() => {
    const saved = localStorage.getItem('linguapop_notebook');
    if (saved) {
      try {
        setNotebook(JSON.parse(saved));
      } catch (e) {
        console.error("Failed to parse notebook", e);
      }
    }
  }, []);

  const saveToNotebook = (entry: DictionaryEntry) => {
    const updated = [entry, ...notebook.filter(item => item.term.toLowerCase() !== entry.term.toLowerCase())];
    setNotebook(updated);
    localStorage.setItem('linguapop_notebook', JSON.stringify(updated));
  };

  const removeFromNotebook = (id: string) => {
    const updated = notebook.filter(item => item.id !== id);
    setNotebook(updated);
    localStorage.setItem('linguapop_notebook', JSON.stringify(updated));
  };

  const handleSearch = async (term: string) => {
    if (!term.trim()) return;
    setLoading(true);
    setView('SEARCH_RESULT');
    try {
      const entry = await geminiService.fetchDictionaryEntry(term, nativeLang.name, targetLang.name);
      setSearchEntry(entry);
    } catch (err) {
      console.error(err);
      alert("Oops! Something went wrong while defining that.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col max-w-md mx-auto shadow-2xl overflow-x-hidden pb-20">
      <Header view={view} setView={setView} />
      
      <main className="flex-1 p-4">
        {view === 'HOME' && (
          <div className="flex flex-col gap-6 animate-slide-in">
            <div className="text-center mt-6">
              <h1 className="text-4xl font-outfit font-extrabold text-indigo-600 mb-2">LinguaPop!</h1>
              <p className="text-slate-500 font-medium">The AI dictionary that pops.</p>
            </div>

            <div className="bg-white rounded-3xl p-6 shadow-sm border border-slate-100">
              <h2 className="text-sm font-bold text-slate-400 uppercase tracking-wider mb-4">My Languages</h2>
              <div className="grid grid-cols-2 gap-4">
                <div className="flex flex-col gap-1">
                  <label className="text-xs font-bold text-slate-600">I speak</label>
                  <select 
                    className="bg-slate-50 border-none rounded-xl p-3 text-sm font-semibold focus:ring-2 focus:ring-indigo-500"
                    value={nativeLang.code}
                    onChange={(e) => setNativeLang(LANGUAGES.find(l => l.code === e.target.value) || LANGUAGES[0])}
                  >
                    {LANGUAGES.map(l => <option key={l.code} value={l.code}>{l.native} ({l.name})</option>)}
                  </select>
                </div>
                <div className="flex flex-col gap-1">
                  <label className="text-xs font-bold text-slate-600">Learning</label>
                  <select 
                    className="bg-indigo-50 border-none rounded-xl p-3 text-sm font-semibold text-indigo-700 focus:ring-2 focus:ring-indigo-500"
                    value={targetLang.code}
                    onChange={(e) => setTargetLang(LANGUAGES.find(l => l.code === e.target.value) || LANGUAGES[2])}
                  >
                    {LANGUAGES.map(l => <option key={l.code} value={l.code}>{l.native} ({l.name})</option>)}
                  </select>
                </div>
              </div>
            </div>

            <SearchBar onSearch={handleSearch} targetLang={targetLang.name} />
          </div>
        )}

        {view === 'SEARCH_RESULT' && (
          <DictionaryResult 
            entry={searchEntry} 
            loading={loading} 
            onSave={saveToNotebook} 
            isSaved={notebook.some(item => item.term === searchEntry?.term)}
            onSearch={handleSearch}
            targetLang={targetLang.name}
          />
        )}

        {view === 'NOTEBOOK' && (
          <Notebook 
            items={notebook} 
            onRemove={removeFromNotebook} 
            onView={(entry) => {
              setSearchEntry(entry);
              setView('SEARCH_RESULT');
            }}
            onStudy={() => setView('STUDY')}
            onStory={() => setView('STORY')}
          />
        )}

        {view === 'STUDY' && (
          <StudyMode 
            items={notebook} 
            onBack={() => setView('NOTEBOOK')} 
            nativeLang={nativeLang.name}
          />
        )}

        {view === 'STORY' && (
          <StoryMode 
            items={notebook} 
            onBack={() => setView('NOTEBOOK')} 
            targetLang={targetLang.name}
            nativeLang={nativeLang.name}
          />
        )}
      </main>

      {/* Persistent Bottom Nav for Mobile Optimization */}
      <nav className="fixed bottom-0 left-1/2 -translate-x-1/2 w-full max-w-md bg-white border-t border-slate-100 px-6 py-3 flex justify-around items-center z-50">
        <button 
          onClick={() => setView('HOME')}
          className={`flex flex-col items-center gap-1 ${view === 'HOME' ? 'text-indigo-600' : 'text-slate-400'}`}
        >
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6"></path></svg>
          <span className="text-[10px] font-bold uppercase">Search</span>
        </button>
        <button 
          onClick={() => setView('NOTEBOOK')}
          className={`flex flex-col items-center gap-1 ${view === 'NOTEBOOK' ? 'text-indigo-600' : 'text-slate-400'}`}
        >
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253"></path></svg>
          <span className="text-[10px] font-bold uppercase">Notebook</span>
        </button>
      </nav>
    </div>
  );
};

export default App;
