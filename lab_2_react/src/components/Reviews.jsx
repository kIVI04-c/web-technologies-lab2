import { useEffect, useState } from 'react';

const VARIANT = 8;

function Reviews() {
  const [comments, setComments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    async function getData() {
      try {
        const response = await fetch(`https://jsonplaceholder.typicode.com/posts/${VARIANT}/comments`);
        if (!response.ok) throw new Error(`HTTP ${response.status}`);
        const data = await response.json();
        setComments(data);
      } catch (err) {
        console.error(err);
        setError('Не вдалося завантажити відгуки.');
      } finally {
        setLoading(false);
      }
    }
    getData();
  }, []);

  return (
    <section className="bg-white dark:bg-slate-800 rounded-2xl p-6 shadow-md border border-slate-100 dark:border-slate-700 md:col-span-2">
      <h2 className="text-2xl font-bold text-slate-800 dark:text-slate-100 mb-6 pb-2 border-b border-slate-100 dark:border-slate-700">
        💬 Відгуки попередніх роботодавців
      </h2>

      {loading && <p className="text-slate-500">Завантаження...</p>}
      {error && <p className="text-red-500">{error}</p>}

      <div className="grid gap-4">
        {comments.map((comment) => (
          <article
            key={comment.id}
            className="p-4 rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-100 dark:border-slate-700"
          >
            <h3 className="font-bold text-slate-900 dark:text-slate-100 capitalize">{comment.name}</h3>
            <p className="text-xs text-blue-600 dark:text-blue-400 mb-2">{comment.email}</p>
            <p className="text-sm text-slate-600 dark:text-slate-300">{comment.body}</p>
          </article>
        ))}
      </div>
    </section>
  );
}

export default Reviews;
