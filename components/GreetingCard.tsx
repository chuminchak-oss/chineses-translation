
import React from 'react';
import { Greeting } from '../types';
import SpeakerIcon from './icons/SpeakerIcon';

interface GreetingCardProps {
  greeting: Greeting;
}

const GreetingCard: React.FC<GreetingCardProps> = ({ greeting }) => {
  const handlePlaySound = () => {
    if ('speechSynthesis' in window) {
      // Cancel any ongoing speech to prevent overlap
      window.speechSynthesis.cancel();
      
      const utterance = new SpeechSynthesisUtterance(greeting.chinese);
      utterance.lang = 'zh-CN';
      utterance.rate = 0.8;
      window.speechSynthesis.speak(utterance);
    } else {
      alert('ขออภัย เบราว์เซอร์ของคุณไม่รองรับการอ่านออกเสียง');
    }
  };

  return (
    <div className="bg-white dark:bg-slate-800 rounded-2xl shadow-lg transform transition-all hover:scale-105 hover:shadow-2xl flex flex-col items-center justify-between p-6 space-y-4 min-h-[280px]">
      <div className="text-center">
        <h2 className="text-5xl font-bold text-slate-800 dark:text-slate-100 mb-2 font-serif">{greeting.chinese}</h2>
        <p className="text-xl text-slate-500 dark:text-slate-400">{greeting.pinyin}</p>
      </div>
      <p className="text-2xl text-emerald-600 dark:text-emerald-400 font-semibold text-center">{greeting.thai}</p>
      <button
        onClick={handlePlaySound}
        className="w-14 h-14 bg-blue-500 text-white rounded-full flex items-center justify-center shadow-md hover:bg-blue-600 transition-colors focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 focus:ring-offset-slate-100 dark:focus:ring-offset-slate-900"
        aria-label={`ฟังเสียง ${greeting.chinese}`}
      >
        <SpeakerIcon className="w-7 h-7" />
      </button>
    </div>
  );
};

export default GreetingCard;
