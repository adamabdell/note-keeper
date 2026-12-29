import React, { useState, useEffect } from "react";
import Header from "./components/Header";
import Footer from "./components/Footer";
import Note from "./components/Note";
import CreateArea from "./components/CreateArea";
import { getNotes, insertNote, removeNote } from "./services/noteApi"

function App() {
  const [notes, setNotes] = useState([]);

  useEffect(() => {
    getNotes()
      .then((data) => {
        console.log("In APP.JSX", data);
        setNotes(data);
      })
      .catch((err) => {
        console.error("Failed to load notes:", err);
      });
  }, []);

  

  function addNote(newNote) {
    insertNote(newNote)
      .then((savedNote) => {
        setNotes((prevNotes) => [...prevNotes, savedNote]);
      })
      .catch((err) => {
        console.error("Failed to add note:", err);
      });
  }

  function deleteNote(id) {

    removeNote(id)
      .then(() => {
        setNotes((prevNotes) => prevNotes.filter((noteItem) => noteItem.id !== id));
      })
      .catch((err) => {
        console.error("Failed to delete note", err.response?.data?.error ?? err.message);
      });
  }

  return (
    <div>
      <Header />
      <CreateArea onAdd={addNote} />
      {notes.map((noteItem) => {
        return (
          <Note
            key={noteItem.id}
            id={noteItem.id}
            title={noteItem.title}
            content={noteItem.content}
            onDelete={deleteNote}
          />
        );
      })}
      <Footer />
    </div>
  );
}

export default App;
