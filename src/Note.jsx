import React, { useState } from 'react';
import './Note.css';

function Note({ note, updateNote, deleteNote }) {
  // State untuk melacak apakah note sedang diedit
  const [isEditing, setIsEditing] = useState(false);
  const [editTitle, setEditTitle] = useState(note.title);
  const [editContent, setEditContent] = useState(note.content);

  // Menyimpan note yang sudah diedit
  const handleSave = () => {
    updateNote(note.id, {
      ...note,
      title: editTitle,
      content: editContent
    });
    setIsEditing(false);
  };

  // Membatalkan editan dan mengembalikan nilai semula
  const handleCancel = () => {
    setEditTitle(note.title);
    setEditContent(note.content);
    setIsEditing(false);
  };

  // Menghapus note dengan konfirmasi
  const handleDelete = () => {
    if (window.confirm('Are you sure you want to delete this note?')) {
      deleteNote(note.id);
    }
  };

  return (
    <div className="note">
      {isEditing ? (
        // Mode Edit (Ketika isEditing true)
        <div className="note-edit">
          <input
            type="text"
            value={editTitle}
            onChange={(e) => setEditTitle(e.target.value)}
            placeholder="Title"
            className="note-edit-input"
            autoFocus
          />
          <textarea
            value={editContent}
            onChange={(e) => setEditContent(e.target.value)}
            placeholder="Take a note..."
            className="note-edit-textarea"
            rows={4}
          />
          <div className="note-edit-actions">
            <button onClick={handleSave} className="note-button note-button-save">
              Save
            </button>
            <button onClick={handleCancel} className="note-button note-button-cancel">
              Cancel
            </button>
          </div>
        </div>
      ) : (
        // Mode Tampilan (Ketika isEditing false)
        <div className="note-view" onClick={() => setIsEditing(true)}>
          {note.title && <h3 className="note-title">{note.title}</h3>}
          <p className="note-content">{note.content}</p>
          <div className="note-actions">
            <button
              onClick={(e) => {
                e.stopPropagation(); // Mencegah mode edit terpicu saat menghapus
                handleDelete();
              }}
              className="note-delete"
              title="Delete note"
            >
              <svg width="24" height="24" viewBox="0 0 24 24">
                {/* Atribut 'd' pada path SVG sudah digabungkan menjadi satu baris */}
                <path fill="currentColor" d="M6 19c0 1.1.9 2 2 2h8c1.1 0 2-.9 2-2V7H6v12zM19 4h-3.5l-1-1h-5l-1 1H5v2h14V4z"/>
              </svg>
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

export default Note;