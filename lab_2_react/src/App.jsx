import { useState, useEffect } from 'react';
import Header from './components/Header';
import Aboutme from './components/Aboutme';
import Education from './components/Education';
import Experience from './components/Experience';
import Skills from './components/Skills';
import Reviews from './components/Reviews';
import Footer from './components/Footer';
import ContactForm from './components/ContactForm';

function App() {
  const [theme, setTheme] = useState('light');

  // Автоматичне визначення теми за часом доби (07:00 - 21:00 денна)
  useEffect(() => {     // [] — запустити 1 раз при старті (якщо без масиву — після кожного рендеру)
    const currentHour = new Date().getHours();
    if (currentHour >= 7 && currentHour < 21) {
      setTheme('light');
    } else {
      setTheme('dark');
    }
  }, []);

  // Застосування класу 'dark' до <body>
  useEffect(() => {      
    if (theme === 'dark') {
      document.body.classList.add('dark');
    } else {
      document.body.classList.remove('dark');
    }
  }, [theme]);

  const toggleTheme = () => {
    setTheme((prevTheme) => (prevTheme === 'light' ? 'dark' : 'light'));
  };

  return (
    <div
      className={`min-h-screen py-8 px-4 transition-colors duration-300 ${
        theme === 'dark'
          ? 'dark bg-slate-950 text-slate-100'
          : 'bg-slate-100 text-slate-900'
      }`}
    >
      <div className="max-w-4xl mx-auto bg-white dark:bg-slate-900 p-6 md:p-8 rounded-2xl shadow-lg border border-slate-200 dark:border-slate-800">
        {/* Верхня панель із перемикачем теми */}
        <div className="flex justify-end mb-4">
          <button
            onClick={toggleTheme}
            className="px-4 py-2 rounded-lg font-semibold text-sm bg-blue-600 hover:bg-blue-700 text-white shadow cursor-pointer transition"
          >
            {theme === 'dark' ? '☀️ Денний режим' : '🌙 Нічний режим'}
          </button>
        </div>

        <Header />
        <main className="space-y-6 mt-6">
          <Aboutme />
          <Education />
          <Experience />
          <Skills />
          <Reviews />
        </main>
        <Footer />
      </div>

      <ContactForm />
    </div>
  );
}

export default App;