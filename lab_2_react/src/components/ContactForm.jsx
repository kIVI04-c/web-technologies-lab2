import { useEffect, useState } from 'react';

// Endpoint Formspree (той самий, що й у Частині 1)
const FORMSPREE_URL = 'https://formspree.io/f/myejzllq';

function ContactForm() {
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    // Не відкриваємо повторно, якщо користувач уже закрив вікно в цій сесії
    if (sessionStorage.getItem('feedbackClosed') === 'true') return;

    const timer = setTimeout(() => setIsOpen(true), 60000); // 1 хвилина
    return () => clearTimeout(timer);
  }, []);

  const handleClose = () => {
    setIsOpen(false);
    sessionStorage.setItem('feedbackClosed', 'true');
  };

  const inputClass =
    'w-full mt-1 px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100 font-normal';

  return (
    <>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/60 p-4">
          <div className="relative w-full max-w-md bg-white dark:bg-slate-800 rounded-2xl p-6 shadow-2xl">
            <h2 className="text-2xl font-bold text-slate-800 dark:text-slate-100 mb-4">Зворотний зв'язок</h2>

            <form action={FORMSPREE_URL} method="POST" className="flex flex-col gap-3 text-sm font-semibold text-slate-700 dark:text-slate-200">
              <label>Ім'я
                <input type="text" name="name" required className={inputClass} />
              </label>
              <label>Email
                <input type="email" name="email" required className={inputClass} />
              </label>
              <label>Номер телефону
                <input type="tel" name="phone" required className={inputClass} />
              </label>
              <label>Повідомлення
                <textarea name="message" rows="4" required className={inputClass} />
              </label>

              <div className="flex gap-3 mt-2">
                <button type="submit" className="flex-1 py-2 rounded-lg bg-blue-600 hover:bg-blue-700 text-white">
                  Надіслати
                </button>
                <button type="button" onClick={handleClose} className="flex-1 py-2 rounded-lg bg-slate-200 hover:bg-slate-300 dark:bg-slate-700 dark:hover:bg-slate-600 text-slate-800 dark:text-slate-100">
                  Закрити
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </>
  );
}

export default ContactForm;
