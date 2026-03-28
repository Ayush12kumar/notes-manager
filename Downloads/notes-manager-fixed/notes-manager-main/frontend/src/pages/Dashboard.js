import React, { useEffect, useState } from 'react';
import API from '../api';
import NoteForm from '../components/NoteForm';
import NoteCard from '../components/NoteCard';

export default function Dashboard() {
  const [notes, setNotes] = useState([]);
  const [editing, setEditing] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const fetchNotes = async () => {
    try {
      setError('');
      const res = await API.get('/notes');
      setNotes(res.data);
    } catch (err) {
      setError(err.response?.data?.message || 'Error fetching notes');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchNotes();
  }, []);

  const createNote = async (payload) => {
    try {
      const res = await API.post('/notes', payload);
      setNotes((prev) => [res.data, ...prev]);
    } catch (err) {
      alert(err.response?.data?.message || 'Create failed');
    }
  };

  const updateNote = async (payload) => {
    try {
      const res = await API.put(`/notes/${editing._id}`, payload);
      setNotes((prev) => prev.map((note) => (note._id === res.data._id ? res.data : note)));
      setEditing(null);
    } catch (err) {
      alert(err.response?.data?.message || 'Update failed');
    }
  };

  const deleteNote = async (id) => {
    if (!window.confirm('Delete this note?')) {
      return;
    }

    try {
      await API.delete(`/notes/${id}`);
      setNotes((prev) => prev.filter((note) => note._id !== id));
      if (editing?._id === id) {
        setEditing(null);
      }
    } catch (err) {
      alert(err.response?.data?.message || 'Delete failed');
    }
  };

  return (
    <div className="dashboard-panel">
      <div className="dashboard-header">
        <h2>Your Notes</h2>
        <p>Create, edit, and delete your notes from one place.</p>
      </div>

      {error && <div className="error-box">{error}</div>}

      <div className="dashboard-layout">
        <section className="container">
          <h3>{editing ? 'Edit Note' : 'Create Note'}</h3>
          <NoteForm
            onSubmit={editing ? updateNote : createNote}
            initial={editing || {}}
            isEditing={Boolean(editing)}
            onCancel={() => setEditing(null)}
          />
        </section>

        <section>
          {loading ? (
            <div className="loading-text">Loading notes...</div>
          ) : notes.length === 0 ? (
            <div className="container empty-state">No notes yet. Create your first note.</div>
          ) : (
            <div className="notes-grid">
              {notes.map((note) => (
                <NoteCard
                  key={note._id}
                  note={note}
                  onEdit={setEditing}
                  onDelete={deleteNote}
                />
              ))}
            </div>
          )}
        </section>
      </div>
    </div>
  );
}
