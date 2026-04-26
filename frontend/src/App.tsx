import { useEffect, useState } from 'react';

type Note = {
  id: number;
  title: string;
  content: string;
  archived: boolean;
};

function App() {
  const [notes, setNotes] = useState<Note[]>([]);
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [showArchived, setShowArchived] = useState(false);

  const fetchNotes = async () => {
    const res = await fetch(
      `http://localhost:3000/notes?archived=${showArchived}`
    );
    const data = await res.json();
    setNotes(data);
  };

  useEffect(() => {
    fetchNotes();
  }, [showArchived]);

  const createNote = async () => {
    await fetch('http://localhost:3000/notes', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ title, content }),
    });

    setTitle('');
    setContent('');
    fetchNotes();
  };

  const toggleArchive = async (id: number, archived: boolean) => {
    await fetch(`http://localhost:3000/notes/${id}`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ archived: !archived }),
    });

    fetchNotes();
  };
  const deleteNote = async (id: number) => {
  await fetch(`http://localhost:3000/notes/${id}`, {
    method: 'DELETE',
    });
    fetchNotes();
  };
  const updateNote = async (
  id: number,
  title: string,
  content: string
  ) => {
    await fetch(`http://localhost:3000/notes/${id}`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ title, content }),
    });

    fetchNotes();
  };
  
  return (
    <div style={{ padding: 20 }}>
      <h1>Notes App</h1>

      <div>
        <button onClick={() => setShowArchived(false)}>Active</button>
        <button onClick={() => setShowArchived(true)}>Archived</button>
      </div>

      <div style={{ marginTop: 10 }}>
        <input
          placeholder="Title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />
        <input
          placeholder="Content"
          value={content}
          onChange={(e) => setContent(e.target.value)}
        />
        <button onClick={createNote}>Create</button>
      </div>

      <ul>
        {notes.map((note) => (
          <li key={note.id}>
            <strong>{note.title}</strong> - {note.content}
            <button
              style={{ marginLeft: 10 }}
              onClick={() => toggleArchive(note.id, note.archived)}
            >
              {note.archived ? 'Unarchive' : 'Archive'}
            </button>
            <button
              style={{ marginLeft: 10 }}
              onClick={() => deleteNote(note.id)}
            >
              Delete
            </button>
            <button
              style={{ marginLeft: 10 }}
              onClick={() => {
                const newTitle = prompt('New title', note.title);
                const newContent = prompt('New content', note.content);

                if (newTitle !== null && newContent !== null) {
                  updateNote(note.id, newTitle, newContent);
                }
              }}
              >
              Edit
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default App;