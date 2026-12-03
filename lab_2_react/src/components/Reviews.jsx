import { useState, useEffect } from 'react';

export default function Reviews() {
  const [comments, setComments] = useState([]);   // useState зберігає масив між рендерами і перемальовує сторінку після setComments
  const [loading, setLoading] = useState(true);

  useEffect(() => {    // useEffect робить запит після рендеру, щоб уникнути нескінченного циклу запитів
    fetch('https://jsonplaceholder.typicode.com/posts/17/comments')
      .then((res) => res.json())
      .then((data) => {
        setComments(data);
        setLoading(false);
      })
      .catch((err) => {
        console.error('Помилка завантаження відгуків:', err);
        setLoading(false);
      });
  }, []);

  return (
    <section className="my-6 p-6 bg-slate-50 dark:bg-slate-800 rounded-xl border-l-4 border-blue-600 shadow-sm">
      <h2 className="text-2xl font-bold text-blue-700 dark:text-blue-400 mb-4">
        Відгуки попередніх роботодавців
      </h2>

      {loading ? (
        <p className="text-slate-500">Завантаження відгуків...</p>
      ) : (
        <div className="space-y-4">
          {comments.map((comment) => (
            <div
              key={comment.id}
              className="p-4 bg-white dark:bg-slate-900 rounded-lg border border-slate-200 dark:border-slate-700"
            >
              <h3 className="font-bold text-slate-800 dark:text-slate-100">
                {comment.name}
              </h3>
              <p className="text-xs text-blue-600 dark:text-blue-400 mb-2">
                {comment.email}
              </p>
              <p className="text-slate-700 dark:text-slate-300 text-sm">
                {comment.body}
              </p>
            </div>
          ))}
        </div>
      )}
    </section>
  );
}