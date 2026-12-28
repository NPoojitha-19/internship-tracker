import { useEffect, useState } from 'react';
import { api } from './api.js';

const STATUSES = ['Applied', 'Assessment', 'Interview', 'Offer', 'Rejected'];
const EMPTY = { company: '', role: '', deadline: '', notes: '' };

export default function App() {
  const [items, setItems] = useState([]);
  const [form, setForm] = useState(EMPTY);
  const [filter, setFilter] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(true);
  const [version, setVersion] = useState(0); // bump to reload the list

  useEffect(() => {
    let current = true; // ignore responses from an older filter
    api(filter && `?status=${filter}`)
      .then(data => current && setItems(data))
      .catch(e => current && setError(e.message))
      .finally(() => current && setLoading(false));
    return () => { current = false; };
  }, [filter, version]);

  async function run(action) {
    setError('');
    try { await action(); setVersion(v => v + 1); }
    catch (e) { setError(e.message); }
  }
  const change = e => setForm({ ...form, [e.target.name]: e.target.value });
  const add = e => {
    e.preventDefault();
    run(async () => { await api('', 'POST', form); setForm(EMPTY); });
  };

  return (
    <main>
      <h1>Internship Tracker</h1>
      <form onSubmit={add}>
        <input name="company" placeholder="Company" value={form.company} onChange={change} required maxLength="100" />
        <input name="role" placeholder="Role" value={form.role} onChange={change} required maxLength="100" />
        <label>Deadline <input type="date" name="deadline" value={form.deadline} onChange={change} /></label>
        <input name="notes" placeholder="Notes" value={form.notes} onChange={change} maxLength="500" />
        <button>Add application</button>
      </form>
      {error && <p role="alert">{error}</p>}
      <label>Show <select value={filter} onChange={e => setFilter(e.target.value)}>
        <option value="">All</option>{STATUSES.map(s => <option key={s}>{s}</option>)}
      </select></label>
      {loading ? <p>Loading…</p> : items.length === 0 ? <p>No applications here yet.</p> : (
        <ul>{items.map(a => (
          <li key={a._id}>
            <div>
              <strong>{a.company}</strong>, {a.role}
              {a.deadline && <div>Due {a.deadline.slice(0, 10)}</div>}
              <div>{a.notes}</div>
            </div>
            <select aria-label={`Status for ${a.company}`} value={a.status}
              onChange={e => run(() => api(`/${a._id}`, 'PUT', { status: e.target.value }))}>
              {STATUSES.map(s => <option key={s}>{s}</option>)}
            </select>
            <button onClick={() => run(() => api(`/${a._id}`, 'DELETE'))}>Delete</button>
          </li>
        ))}</ul>
      )}
    </main>
  );
}
