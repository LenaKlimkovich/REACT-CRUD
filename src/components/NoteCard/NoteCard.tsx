import { useState } from "react";
interface Card {
  id: Date;
  content: string;
}

interface NoteCardProps {
  note: Card;
  onNoteDeleted: (id: Date) => void;
}

export default function NoteCard({ note, onNoteDeleted }: NoteCardProps) {
  const [isDeleted, setIsDeleted] = useState(false);
  const handleNoteDeleted = (e: React.MouseEvent<HTMLButtonElement>) => {
    e.preventDefault();
    setIsDeleted(true);
    onNoteDeleted(note.id);
  };
  return (
    <div className="note-card">
      <p>{note.content}</p>
      <button
        onClick={handleNoteDeleted}
        disabled={isDeleted}
        className="delete-btn"
      >
        {isDeleted ? "..." : "✖"}
      </button>
    </div>
  );
}
