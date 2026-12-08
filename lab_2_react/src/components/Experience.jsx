function Experience() {
  return (
    <section className="bg-white dark:bg-slate-800 rounded-2xl p-6 shadow-md border border-slate-100 dark:border-slate-700 md:col-span-2">
      <h2 className="text-2xl font-bold text-slate-800 dark:text-slate-100 mb-6 pb-2 border-b border-slate-100 dark:border-slate-700">
        💼 Досвід та навчальні проєкти
      </h2>
      <div className="space-y-6">
        <article className="p-4 rounded-xl hover:bg-slate-50 dark:hover:bg-slate-700 transition-all border border-transparent hover:border-slate-200 dark:hover:border-slate-600">
          <div className="flex justify-between items-start mb-2">
            <h3 className="text-lg font-bold text-slate-900 dark:text-slate-100">Розробка алгоритмічних та розрахункових модулів</h3>
            <span className="text-xs font-semibold text-blue-600 bg-blue-50 dark:text-blue-300 dark:bg-blue-900/40 px-2.5 py-1 rounded-md">2025 – 2026</span>
          </div>
          <p className="text-slate-600 dark:text-slate-300 text-sm leading-relaxed mb-3">
            Створення структурного коду на мові C#, моделювання розрахунків та дослідження взаємодії систем.
          </p>
          <div className="flex gap-2">
            <span className="text-xs font-medium text-slate-500 bg-slate-100 dark:text-slate-300 dark:bg-slate-700 px-2 py-0.5 rounded">C#</span>
            <span className="text-xs font-medium text-slate-500 bg-slate-100 dark:text-slate-300 dark:bg-slate-700 px-2 py-0.5 rounded">Algorithms</span>
          </div>
        </article>

        <article className="p-4 rounded-xl hover:bg-slate-50 dark:hover:bg-slate-700 transition-all border border-transparent hover:border-slate-200 dark:hover:border-slate-600">
          <div className="flex justify-between items-start mb-2">
            <h3 className="text-lg font-bold text-slate-900 dark:text-slate-100">Практикум з інтернет-безпеки та вебтехнологій</h3>
            <span className="text-xs font-semibold text-blue-600 bg-blue-50 dark:text-blue-300 dark:bg-blue-900/40 px-2.5 py-1 rounded-md">2026</span>
          </div>
          <p className="text-slate-600 dark:text-slate-300 text-sm leading-relaxed mb-3">
            Аналіз TLS-сертифікатів, заголовків безпеки та сесійних файлів cookies у браузерних інструментах DevTools.
          </p>
          <div className="flex gap-2">
            <span className="text-xs font-medium text-slate-500 bg-slate-100 dark:text-slate-300 dark:bg-slate-700 px-2 py-0.5 rounded">DevTools</span>
            <span className="text-xs font-medium text-slate-500 bg-slate-100 dark:text-slate-300 dark:bg-slate-700 px-2 py-0.5 rounded">HTTP/TLS</span>
          </div>
        </article>
      </div>
    </section>
  );
}

export default Experience;