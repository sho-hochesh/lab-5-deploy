import { useState, useEffect } from 'react';

export default function Footer() {
  const [systemInfo, setSystemInfo] = useState({
    userAgent: '',
    platform: '',
  });

  useEffect(() => {
    const info = {
      userAgent: navigator.userAgent,
      platform: navigator.platform,
    };

    // Зберігаємо дані в localStorage
    localStorage.setItem('reactSystemInfo', JSON.stringify(info));

    // Зчитуємо збережені дані з localStorage
    const saved = localStorage.getItem('reactSystemInfo');
    if (saved) {
      setSystemInfo(JSON.parse(saved));
    }
  }, []);

  return (
    <footer className="mt-8 pt-6 border-t border-slate-300 dark:border-slate-700 text-sm text-slate-600 dark:text-slate-400">
      <p className="font-semibold text-slate-800 dark:text-slate-200 mb-1">
        Системна інформація (з localStorage):
      </p>
      <p>
        <strong>Платформа (ОС):</strong> {systemInfo.platform}
      </p>
      <p className="break-all">
        <strong>Браузер (User Agent):</strong> {systemInfo.userAgent}
      </p>
    </footer>
  );
}