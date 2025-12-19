'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { addNote } from '@/lib/notes';

export default function AddNotePage() {
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const router = useRouter();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title || !content) return;

    addNote({
      id: Date.now().toString(),
      title,
      content
    });

    router.push('/notes');
  };

  return (
    <div>
      <h4 style={{fontStyle:'italic'}}>Add New Note</h4>
      <form onSubmit={handleSubmit}>
        <div>
          <label>Title:</label><br />
          <input value={title} onChange={e => setTitle(e.target.value)} required />
        </div>
        <div>
          <label>Content:</label><br />
          <textarea value={content} onChange={e => setContent(e.target.value)} required />
        </div>
        <button className='btn btn-primary' type="submit"> ✔️ Save Note</button>
      </form>
    </div>
  );
}
