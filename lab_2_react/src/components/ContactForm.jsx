import { useState, useEffect } from 'react';

export default function ContactForm() {
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {    // Щоб не відкривалось знову за сесію — при закритті записуємо прапорець у sessionStorage
      setIsOpen(true);
    }, 60000);

    return () => clearTimeout(timer);
  }, []);

  if (!isOpen) return null;    // Декларативний підхід: міняємо стан isOpen замість ручного document.getElementById

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4">
      <div className="relative w-full max-w-md bg-white dark:bg-slate-800 text-slate-900 dark:text-slate-100 p-6 rounded-xl shadow-2xl border border-slate-200 dark:border-slate-700">
        <button
          onClick={() => setIsOpen(false)}
          className="absolute top-3 right-4 text-2xl font-bold text-slate-500 hover:text-red-500 cursor-pointer"
          aria-label="Закрити"
        >
          &times;
        </button>

        <h2 className="text-xl font-bold text-blue-600 dark:text-blue-400 mb-4">
          Зворотний зв'язок
        </h2>

        <form
          action="https://formspree.io/f/mwloyaaj"
          method="POST"
          className="flex flex-col gap-3"
        >
          <input
            type="text"
            name="name"
            placeholder="Ваше ім'я"
            required
            className="p-2.5 rounded-lg border border-slate-300 dark:border-slate-600 bg-slate-50 dark:bg-slate-900 text-slate-900 dark:text-white"
          />
          <input
            type="email"
            name="email"
            placeholder="Ваш Email"
            required
            className="p-2.5 rounded-lg border border-slate-300 dark:border-slate-600 bg-slate-50 dark:bg-slate-900 text-slate-900 dark:text-white"
          />
          <input
            type="tel"
            name="phone"
            placeholder="Номер телефону"
            required
            className="p-2.5 rounded-lg border border-slate-300 dark:border-slate-600 bg-slate-50 dark:bg-slate-900 text-slate-900 dark:text-white"
          />
          <textarea
            name="message"
            rows="4"
            placeholder="Повідомлення"
            required
            className="p-2.5 rounded-lg border border-slate-300 dark:border-slate-600 bg-slate-50 dark:bg-slate-900 text-slate-900 dark:text-white"
          />
          <div className="flex gap-2 mt-2">
            <button
              type="submit"
              className="flex-1 py-2.5 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-lg cursor-pointer transition"
            >
              Надіслати
            </button>
            <button
              type="button"
              onClick={() => setIsOpen(false)}
              className="px-4 py-2.5 bg-slate-200 dark:bg-slate-700 hover:bg-slate-300 dark:hover:bg-slate-600 font-semibold rounded-lg cursor-pointer transition"
            >
              Закрити
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}