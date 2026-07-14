import { useEffect, useState, useCallback } from "react";
import axios from "axios";
import NotesList from "./components/NotesList/NotesList";
import NotesForm from "./components/NotesForm/NotesForm";
import "./App.css";

export default function App() {
  const [notes, setNotes] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  // Получение заметок с сервера
  const requestedNotes = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const response = await axios.get("http://localhost:7070/notes");
      setNotes(response.data);
    } catch (err) {
      setError(err.message || "Что-то пошло не так");
    } finally {
      setLoading(false);
    }
  }, []); 

  useEffect(() => {
          // eslint-disable-next-line react-hooks/set-state-in-effect      
    requestedNotes();
  }, [requestedNotes]);

  const handleNoteAdded = async (text) => {
    try {
   const response = await axios.post("http://localhost:7070/notes", { content: text });
   const newNote = response.data?.id 
      ? response.data 
      : { id: Date.now(), content: text }; 
    
    setNotes(prev => [...prev, newNote]);
    } catch (err) {
      setError("Не удалось добавить заметку: " + err.message);
    }
  };

  // Удаление заметки
  const handleNoteDeleted = async (id) => {
    try {
      await axios.delete(`http://localhost:7070/notes/${id}`);
      setNotes(prev => prev.filter(note => note.id !== id));
      requestedNotes()
    } catch (err) {
      setError("Не удалось удалить заметку: " + err.message);
    }
  };

  return (
    <div className="container">
      <div className="header">
        <h1>Notes</h1>
        <button
          onClick={requestedNotes}
          disabled={loading}
          className="refresh-btn"
          aria-label="Обновить заметки"
        >
          <svg 
            className="refresh-btn-svg"
            xmlns="http://w3.org" // Исправлена опечатка в xmlns
            viewBox="0 0 24 24" 
            fill="none" 
            stroke="currentColor" 
            strokeWidth="2" 
            strokeLinecap="round" 
            strokeLinejoin="round" 
          >
            <path d="M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8" />
            <path d="M21 3v5h-5" />
            <path d="M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16" />
            <path d="M3 21v-5h5" />
          </svg>
        </button>
      </div>

      {error && <div className="error-message">Ошибка: {error}</div>}

      {loading && <div className="loading">Загрузка заметок...</div>}

      {!loading && notes.length === 0 && (
        <p>Заметок пока нет. Добавьте первую!</p>
      )}

      <NotesList notes={notes} onNoteDeleted={handleNoteDeleted} />
      <NotesForm onNoteAdded={handleNoteAdded} />
    </div>
  );
}
