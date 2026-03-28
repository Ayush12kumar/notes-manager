import React from 'react';

export default function NoteCard({ note, onEdit, onDelete }) {
  return (
    <article className="note-card">
      <h3>{note.title}</h3>
      <p>{note.description}</p>
      <div className="note-meta">
        Last updated: {new Date(note.updatedAt || note.createdAt).toLocaleString()}
      </div>
      <div className="note-actions" style={{ marginTop: '14px' }}>
        <button type="button" className="secondary-btn" onClick={() => onEdit(note)}>
          Edit
        </button>
        <button type="button" className="danger-btn" onClick={() => onDelete(note._id)}>
          Delete
        </button>
      </div>
    </article>
  );
}
