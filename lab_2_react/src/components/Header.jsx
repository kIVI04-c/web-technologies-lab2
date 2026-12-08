function Header({ theme, onToggleTheme }) {
  return (
    <header className="bg-gradient-to-r from-blue-700 to-indigo-800 dark:from-slate-800 dark:to-slate-950 text-white rounded-2xl p-8 shadow-xl mb-8 flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
      <div>
        <h1 className="text-4xl font-extrabold tracking-tight mb-2">Ілля Іванів</h1>
        <p className="text-xl text-blue-100 font-medium">Junior Software / Web Developer</p>
        <span className="inline-block mt-3 px-3 py-1 bg-blue-500/30 border border-blue-400/40 rounded-full text-xs font-semibold tracking-wide text-blue-100">
          ● Відкритий до пропозицій
        </span>
        <button
          type="button"
          onClick={onToggleTheme}
          className="block mt-4 px-4 py-2 bg-white/15 hover:bg-white/25 border border-white/20 rounded-lg text-sm font-semibold transition-colors"
        >
          {theme === 'dark' ? '☀️ Денна тема' : '🌙 Нічна тема'}
        </button>
      </div>
<div className="flex flex-col gap-2 bg-white/10 backdrop-blur-sm p-4 rounded-xl border border-white/10 w-full md:w-auto">
  <a 
    href="mailto:illia.ivaniv.kb.2025@lpnu.ua" 
    className="text-sm font-medium hover:text-blue-200 transition-colors flex items-center gap-2"
  >
    ✉ illia.ivaniv.kb.2025@lpnu.ua
  </a>
  <a 
    href="https://github.com/kIVI04-c/web-technologies-lab2" 
    target="_blank" 
    rel="noopener noreferrer" 
    className="text-sm font-medium hover:text-blue-200 transition-colors flex items-center gap-2"
  >
    ⚡ github.com/kIVI04-c
  </a>
</div>
    </header>
  );
}

export default Header;