import NoteCard from "../NoteCard/NoteCard";

interface NotesListProps {
  notes: { id: Date; content: string }[];
  onNoteDeleted: (id: Date) => void;
}
export default function NotesList({ notes, onNoteDeleted }: NotesListProps) {
  if (notes.length === 0) {
    return <p className="notes-empty">Заметок пока нет. Добавьте первую!</p>;
  }

  return (
    <div
      className="notes-list"
      style={{ display: "flex", flexWrap: "wrap", gap: "50px" }}
    >
      {notes.map((note) => (
        <NoteCard
          key={note.id}
          note={note}
          onNoteDeleted={onNoteDeleted}
        />
      ))}
    </div>
  );
}
