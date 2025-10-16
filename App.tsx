
import React from 'react';
import GreetingCard from './components/GreetingCard';
import { GREETINGS_DATA } from './constants';

const App: React.FC = () => {
  return (
    <div className="min-h-screen bg-slate-100 dark:bg-slate-900 text-slate-800 dark:text-slate-200 font-sans p-4 sm:p-6 lg:p-8">
      <div className="max-w-7xl mx-auto">
        <header className="text-center my-8">
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-blue-500 to-emerald-500">
            เรียนภาษาจีน: คำทักทาย
          </h1>
          <p className="mt-4 text-lg sm:text-xl text-slate-600 dark:text-slate-400">
            มาเรียนรู้คำทักทายภาษาจีนพื้นฐานกันเถอะ!
          </p>
        </header>

        <main>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
            {GREETINGS_DATA.map((greeting) => (
              <GreetingCard key={greeting.id} greeting={greeting} />
            ))}
          </div>
        </main>

        <footer className="text-center mt-12 py-6 border-t border-slate-200 dark:border-slate-700">
          <p className="text-slate-500 dark:text-slate-400">
            สร้างสรรค์ด้วย React, TypeScript, และ Tailwind CSS
          </p>
        </footer>
      </div>
    </div>
  );
};

export default App;
