import { useEffect, useState } from 'react';
import Header from './components/Header';
import Experience from './components/Experience';
import Education from './components/Education';
import Reviews from './components/Reviews';
import ContactForm from './components/ContactForm';
import Footer from './components/Footer';

function getThemeByTime() {
  const hours = new Date().getHours();
  // Денна тема: 07:00–21:00, нічна — решта часу
  return hours >= 7 && hours < 21 ? 'light' : 'dark';
}

function App() {
  const [theme, setTheme] = useState('light');

  // Автоматичне перемикання при початковому завантаженні
  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect -- так вимагає методичка
    setTheme(getThemeByTime());
  }, []);

  // Ручне перемикання
  const toggleTheme = () => setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));

  return (
    <div className={theme === 'dark' ? 'dark' : ''}>
      <div className="min-h-screen bg-slate-100 dark:bg-slate-900 py-10 px-4 sm:px-6 lg:px-8 font-sans transition-colors">
        <div className="max-w-4xl mx-auto">
          <Header theme={theme} onToggleTheme={toggleTheme} />

          <main className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <section className="bg-white dark:bg-slate-800 rounded-2xl p-6 shadow-md border border-slate-100 dark:border-slate-700">
              <h2 className="text-2xl font-bold text-slate-800 dark:text-slate-100 mb-4 pb-2 border-b border-slate-100 dark:border-slate-700">
                🛠 Технічні навички
              </h2>
              <div className="flex flex-wrap gap-2">
                {['C#', 'React', 'JavaScript', 'Tailwind CSS', 'Vite', 'Git', 'Linux'].map((skill) => (
                  <span
                    key={skill}
                    className="px-3 py-1.5 bg-slate-100 dark:bg-slate-700 dark:text-slate-200 hover:bg-blue-600 hover:text-white transition-all text-slate-700 text-sm font-semibold rounded-lg cursor-default shadow-sm hover:scale-105"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </section>

            <Education />
            <Experience />
            <Reviews />
          </main>

          <Footer />
        </div>
      </div>

      <ContactForm />
    </div>
  );
}

export default App;
