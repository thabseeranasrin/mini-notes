type Note = {
  id: string;
  title: string;
  content: string;
};

let notes: Note[] = [];

export function getNotes(): Note[] {
  return notes;
}

export function addNote(note: Note) {
  notes.push(note);
}

export function deleteNote(id: string) {
  notes = notes.filter(note => note.id !== id);
}

