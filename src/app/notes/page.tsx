'use client';

import { useEffect, useState } from 'react';
import { getNotes, deleteNote } from '@/lib/notes';
import Link from 'next/link';

export default function NotesPage() {
  const [notes, setNotes] = useState(() => getNotes());

  const handleDelete = (id: string) => {
    deleteNote(id);
    setNotes(getNotes());
  };

  return (
    <div>
      <h4 style={{fontStyle:"italic"}}>All Notes</h4>
      <Link href="/notes/addnotes">
        <button className='btn btn-primary'> ➕ Add New Note</button>
      </Link>
      <ul>
        {notes.length === 0 ? (
          <p className='text-center'>No notes found.</p>
        ) : (
          notes.map(note => (
            <li key={note.id} style={{ marginBottom: '1rem' }}>
              <h5>{note.title}</h5>
              <p>{note.content}</p>
              <button  className='btn btn-danger' onClick={() => handleDelete(note.id)}>Delete ❌</button>
            </li>
          ))
        )}
      </ul>
      </div>
    
  );
}
