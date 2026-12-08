import { useEffect, useState } from 'react';

function Footer() {
  const [systemInfo, setSystemInfo] = useState(null);

  useEffect(() => {
    // Зчитуємо дані про систему під час монтування компонента
    const info = {
      userAgent: navigator.userAgent,
      platform: navigator.platform,
      language: navigator.language,
    };

    // Зберігаємо їх у localStorage
    localStorage.setItem('systemInfo', JSON.stringify(info));

    // Отримуємо дані з localStorage для відображення
    const saved = JSON.parse(localStorage.getItem('systemInfo'));
    // eslint-disable-next-line react-hooks/set-state-in-effect -- так вимагає методичка
    setSystemInfo(saved);
  }, []);

  return (
    <footer className="mt-12 text-center text-sm text-slate-400 py-6 border-t border-slate-200 dark:border-slate-700">
      <p>&copy; 2026 Ілля Іванів. Побудовано за допомогою React та Tailwind CSS v4.</p>

      {systemInfo && (
        <div className="mt-4 text-left bg-white dark:bg-slate-800 rounded-xl p-4 border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300">
          <h3 className="font-semibold mb-2">Інформація про систему (localStorage)</h3>
          <ul className="space-y-1 break-words">
            <li><strong>User Agent:</strong> {systemInfo.userAgent}</li>
            <li><strong>Platform:</strong> {systemInfo.platform}</li>
            <li><strong>Language:</strong> {systemInfo.language}</li>
          </ul>
        </div>
      )}
    </footer>
  );
}

export default Footer;
