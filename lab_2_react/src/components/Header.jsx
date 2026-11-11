function Header() {
  return (
    <header className="bg-gradient-to-r from-blue-700 to-indigo-800 text-white rounded-2xl p-8 shadow-xl mb-8 flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
      <div>
        <h1 className="text-4xl font-extrabold tracking-tight mb-2">Ілля Іванів</h1>
        <p className="text-xl text-blue-100 font-medium">Junior Software / Web Developer</p>
        <span className="inline-block mt-3 px-3 py-1 bg-blue-500/30 border border-blue-400/40 rounded-full text-xs font-semibold tracking-wide text-blue-100">
          ● Відкритий до пропозицій
        </span>
      </div>
      <div className="flex flex-col gap-2 bg-white/10 backdrop-blur-sm p-4 rounded-xl border border-white/10 w-full md:w-auto">
        <a 
          href="mailto:example@gmail.com" 
          className="text-sm font-medium hover:text-blue-200 transition-colors flex items-center gap-2"
        >
          ✉ example@gmail.com
        </a>
        <a 
          href="https://github.com" 
          target="_blank" 
          rel="noopener noreferrer" 
          className="text-sm font-medium hover:text-blue-200 transition-colors flex items-center gap-2"
        >
          ⚡ GitHub Профіль
        </a>
      </div>
    </header>
  );
}

export default Header;