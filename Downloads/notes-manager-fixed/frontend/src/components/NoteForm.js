import React, { useEffect, useState } from 'react';

export default function NoteForm({ onSubmit, initial = {}, isEditing = false, onCancel }) {
  const [title, setTitle] = useState(initial.title || '');
  const [description, setDescription] = useState(initial.description || '');

  useEffect(() => {
    setTitle(initial.title || '');
    setDescription(initial.description || '');
  }, [initial]);

  const submit = (e) => {
    e.preventDefault();

    if (!title.trim() || !description.trim()) {
      alert('Title and description are required');
      return;
    }

    onSubmit({
      title: title.trim(),
      description: description.trim(),
    });

    if (!isEditing) {
      setTitle('');
      setDescription('');
    }
  };

  return (
    <form onSubmit={submit} className="note-form">
      <label>
        Title
        <input
          placeholder="Enter note title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          required
        />
      </label>

      <label>
        Description
        <textarea
          placeholder="Write your note here"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          required
        />
      </label>

      <div className="form-actions">
        <button type="submit" className="primary-btn">
          {isEditing ? 'Update Note' : 'Save Note'}
        </button>

        {isEditing && (
          <button type="button" className="secondary-btn" onClick={onCancel}>
            Cancel
          </button>
        )}
      </div>
    </form>
  );
}
