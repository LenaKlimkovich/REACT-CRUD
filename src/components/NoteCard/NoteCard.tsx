import { useState } from "react";
import axios from "axios";

interface NoteCardProps {
  note: { id: number; content: string };
  onNoteDeleted: () => void;
}

export default function NoteCard({ note, onNoteDeleted }: NoteCardProps) {
  const [isDeleted, setIsDeleted] = useState(false);
  const handleDelete = async () => {
    setIsDeleted(true);
    try {
      await axios.delete(`http://localhost:7070/notes/${note.id}`);
      onNoteDeleted();
    } catch (error) {
      alert("Не удалось удалить заметку");
      setIsDeleted(false);
    }
  };

  return (
    <div className="note-card">
      <p>{note.content}</p>
      <button
        onClick={handleDelete}
        disabled={isDeleted}
        className="delete-btn"
      >
        {isDeleted ? "..." : "✖"}
      </button>
    </div>
  );
}
