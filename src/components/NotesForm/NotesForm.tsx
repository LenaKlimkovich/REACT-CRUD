import axios from "axios";
import { useState } from "react";

interface NotesFormProps {
  notes: { id: number; content: string }[];
  onNoteAdded: () => void;
}

export default function NotesForm({ notes, onNoteAdded }: NotesFormProps) {
  const [value, setValue] = useState("");

  const addedNewNote = async () => {
    const nextId = notes.length > 0 ? notes[notes.length - 1].id + 1 : 1;
    if (!value.trim()) return;
    try {
      const response = await axios.post("http://localhost:7070/notes/", {
        id: nextId,
        content: value,
      });

      console.log("Данные успешно отправлены:", response.data);
      setValue("");
      onNoteAdded();
    } catch (error) {
      console.error("Ошибка при отправке запроса:", error);
    }
  };

return (
  <div className="notes-form">
    <span className="form-title">New note</span>
    <form className="form" onSubmit={addedNewNote}>
      <div className="form-input-container">
        <textarea
          className="form-input"
          id="form-input"
          value={value}
          onChange={(e) => setValue(e.target.value)}
          required
        />
        <button type="submit" className="add-btn">
          <svg className="add-btn-svg" viewBox="0 0 24 24" width="20" height="20" fill="currentColor">
            <path d="M5 13h11.86l-5.43 5.43 1.42 1.42L21.14 12l-8.29-8.29-1.42 1.42L16.86 11H5v2z"/>
          </svg>
        </button>
      </div>
    </form>
  </div>
);
}
