'use client';

import { useEffect, useState } from 'react';

// The browser only talks to this Next.js app (/api/...).
// The route in app/api/[...path]/route.js forwards the call to the backend
// service inside Kubernetes (BACKEND_URL from the ConfigMap).
export default function Home() {
  const [notes, setNotes] = useState([]);
  const [info, setInfo] = useState(null);
  const [text, setText] = useState('');
  const [error, setError] = useState('');

  async function load() {
    try {
      const [notesRes, infoRes] = await Promise.all([fetch('/api/notes'), fetch('/api/info')]);
      if (!notesRes.ok) throw new Error(`Backend returned ${notesRes.status}`);
      setNotes(await notesRes.json());
      if (infoRes.ok) setInfo(await infoRes.json());
      setError('');
    } catch (e) {
      setError(String(e.message || e));
    }
  }

  async function addNote(e) {
    e.preventDefault();
    if (!text.trim()) return;
    const res = await fetch('/api/notes', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ content: text }),
    });
    if (res.ok) {
      setText('');
      load();
    } else {
      setError(`Could not save note (${res.status})`);
    }
  }

  async function removeNote(id) {
    await fetch(`/api/notes/${id}`, { method: 'DELETE' });
    load();
  }

  useEffect(() => { load(); }, []);

  return (
    <main style={{ maxWidth: 640, margin: '0 auto', padding: '32px 16px' }}>
      <h1 style={{ marginBottom: 4 }}>Notes App</h1>
      <p style={{ marginTop: 0, color: '#5b6478' }}>
        DevOps Final Project: Next.js + Spring Boot + PostgreSQL on Kubernetes
      </p>

      <div style={{ background: '#fff', borderRadius: 8, padding: 12, fontSize: 14, marginBottom: 16 }}>
        <div>Frontend version: <b>{process.env.NEXT_PUBLIC_APP_VERSION || 'dev'}</b></div>
        <div>
          Backend version: <b>{info ? info.version : '...'}</b>
          {info && <> · env: <b>{info.environment}</b> · pod: <code>{info.pod}</code></>}
        </div>
      </div>

      <form onSubmit={addNote} style={{ display: 'flex', gap: 8, marginBottom: 16 }}>
        <input
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="Write a note..."
          maxLength={500}
          style={{ flex: 1, padding: 10, borderRadius: 6, border: '1px solid #c8cedb', fontSize: 16 }}
        />
        <button type="submit" style={{ padding: '10px 16px', borderRadius: 6, border: 0, background: '#2f6fed', color: '#fff', fontSize: 16 }}>
          Add
        </button>
      </form>

      {error && <p style={{ color: '#c0392b' }}>{error}</p>}

      <ul style={{ listStyle: 'none', padding: 0 }}>
        {notes.map((n) => (
          <li key={n.id} style={{ background: '#fff', borderRadius: 8, padding: 12, marginBottom: 8, display: 'flex', justifyContent: 'space-between', gap: 8 }}>
            <span style={{ wordBreak: 'break-word' }}>{n.content}</span>
            <button onClick={() => removeNote(n.id)} style={{ border: 0, background: 'none', color: '#c0392b', cursor: 'pointer' }}>
              Delete
            </button>
          </li>
        ))}
        {notes.length === 0 && !error && <li style={{ color: '#5b6478' }}>No notes yet.</li>}
      </ul>
    </main>
  );
}
