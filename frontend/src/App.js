  import { useState, useEffect } from 'react';

  function App() {
    const [notes, setNotes] = useState([]);
    const [title, setTitle] = useState("");
    const [content, setContent] = useState("");
    const [editingNote, setEditingNote] = useState(null);
    const [updatedTitle, setUpdatedTitle] = useState("");
    const [updatedContent, setUpdatedContent] = useState("");

    useEffect(() => {
      fetch('http://localhost:5000/notes')
        .then(res => res.json())
        .then(data => setNotes(data))
        .catch(err => console.error(err));
    }, []);

    const addNote = (e) => {
      e.preventDefault();
      fetch('http://localhost:5000/notes', {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({ title, content})
      })
        .then(res => res.json())
        .then(newNote => {
          setNotes([...notes, newNote]);
          setTitle("");
          setContent("");
        })
        .catch(err => console.log(err));
    }

    const deleteNote = (id) => {
      fetch(`http://localhost:5000/notes/${id}`, {
        method: "DELETE",
      })
        .then(() => {
          setNotes(notes.filter(note => note.id !==id));
        })
        .catch(err => console.log(err));
      };

    const updateNote = (id, newTitle, newContent) => {
      return fetch(`http://localhost:5000/notes/${id}`, {
        method: "PUT",
        headers: {"Content-Type": "application/json"},
        body: JSON.stringify({ title: newTitle, content: newContent })
      })
        .then(res => res.json())
        .then(updatedNote => {
          setNotes(notes.map(note =>
            note.id === updatedNote.id ? updatedNote : note
          ));
          return updatedNote;
        })
        .catch(err => console.log(err));
    }

    const handleEditNote = (note) => {
      setEditingNote(note);
      setUpdatedTitle(note.title);
      setUpdatedContent(note.content);
    };

    const handleCancelEdit = () => {
      setEditingNote(null);
      setUpdatedTitle('');
      setUpdatedContent('');
    };

    const handleSaveEdit = async (e) => {
      e.preventDefault();
      await updateNote(editingNote.id, updatedTitle, updatedContent);

      setEditingNote(null);
      setUpdatedContent('');
      setUpdatedTitle('');
    };

    return(
      <div>
        <h1>Notes</h1>
        <form onSubmit={addNote} id='mainForm'>
          <div id='inputContainer'>
            <input
              value={title}
              onChange={e => setTitle(e.target.value)}
              placeholder="Title"/>
            <input
              value={content}
              onChange={e => setContent(e.target.value)}
              placeholder="Content"/>
          </div>
          <button>Add Note</button>
        </form>
        
        <div id="notes">
          {notes.map(note => (
            <div className="noteContainer" key={note.id}>
              {editingNote && editingNote.id === note.id ? (
                <form onSubmit={handleSaveEdit} id='editForm'>
                <input
                  value={updatedTitle}
                  onChange={e => setUpdatedTitle(e.target.value)}
                  placeholder='Title'/>
                <input
                  value={updatedContent}
                  onChange={e => setUpdatedContent(e.target.value)}
                  placeholder='Content'/>
                <button type='submit'>Save</button>
                <button type='button' onClick={handleCancelEdit}>Cancel</button>
                </form>
              ) : (
                <>
                <div className="title"><strong>{note.title}</strong></div>
                <div className="content">{note.content}</div>
                <button onClick={() => handleEditNote(note)}>Edit</button>
                <button onClick={() => deleteNote(note.id)}>Delete</button></>)}
            </div>  
          ))}
        </div>
      </div>
    );
  }

  export default App;