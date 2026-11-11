import Header from './components/Header';
import Experience from './components/Experience';
import Education from './components/Education';
import Footer from './components/Footer';

function App() {
  return (
    <div className="min-h-screen bg-slate-100 py-10 px-4 sm:px-6 lg:px-8 font-sans">
      <div className="max-w-4xl mx-auto">
        <Header />
        
        <main className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <section className="bg-white rounded-2xl p-6 shadow-md border border-slate-100">
            <h2 className="text-2xl font-bold text-slate-800 mb-4 pb-2 border-b border-slate-100">
              🛠 Технічні навички
            </h2>
            <div className="flex flex-wrap gap-2">
              {['C#', 'React', 'JavaScript', 'Tailwind CSS', 'Vite', 'Git', 'Linux'].map((skill) => (
                <span 
                  key={skill}
                  className="px-3 py-1.5 bg-slate-100 hover:bg-blue-600 hover:text-white transition-all text-slate-700 text-sm font-semibold rounded-lg cursor-default shadow-sm hover:scale-105"
                >
                  {skill}
                </span>
              ))}
            </div>
          </section>

          <Education />
          <Experience />
        </main>

        <Footer />
      </div>
    </div>
  );
}

export default App;