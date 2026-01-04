
import React, { useState } from 'react';
import { geminiService } from '../services/geminiService';

interface AudioPlayerButtonProps {
  text: string;
  size?: 'small' | 'large';
  voice?: string;
}

const AudioPlayerButton: React.FC<AudioPlayerButtonProps> = ({ text, size = 'large', voice = 'Kore' }) => {
  const [isPlaying, setIsPlaying] = useState(false);

  const handlePlay = async (e: React.MouseEvent) => {
    e.stopPropagation();
    if (isPlaying) return;
    
    setIsPlaying(true);
    const audioBuffer = await geminiService.generateAudio(text, voice);
    
    if (audioBuffer) {
      const audioCtx = new (window.AudioContext || (window as any).webkitAudioContext)({ sampleRate: 24000 });
      const source = audioCtx.createBufferSource();
      source.buffer = audioBuffer;
      source.connect(audioCtx.destination);
      source.start();
      source.onended = () => setIsPlaying(false);
    } else {
      setIsPlaying(false);
    }
  };

  const buttonClass = size === 'large' 
    ? "p-2.5 bg-white/20 hover:bg-white/30 rounded-full text-white backdrop-blur-md transition-all active:scale-90"
    : "p-1.5 bg-indigo-50 hover:bg-indigo-100 rounded-lg text-indigo-600 transition-all active:scale-90";

  const iconSize = size === 'large' ? "w-6 h-6" : "w-4 h-4";

  return (
    <button onClick={handlePlay} disabled={isPlaying} className={buttonClass}>
      {isPlaying ? (
        <svg className={`${iconSize} animate-pulse`} fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zM9 7a1 1 0 112 0v4a1 1 0 11-2 0V7zm-1 9a1 1 0 100-2 1 1 0 000 2z" clipRule="evenodd"></path></svg>
      ) : (
        <svg className={iconSize} fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M9.383 3.076A1 1 0 0110 4v12a1 1 0 01-1.707.707L4.586 13H2a1 1 0 01-1-1V8a1 1 0 011-1h2.586l3.707-3.707a1 1 0 011.09-.217zM14.657 14.95a1 1 0 01-1.414 0 1 1 0 010-1.414 4.5 4.5 0 000-6.364 1 1 0 011.414-1.414 6.5 6.5 0 010 9.192z" clipRule="evenodd"></path></svg>
      )}
    </button>
  );
};

export default AudioPlayerButton;
