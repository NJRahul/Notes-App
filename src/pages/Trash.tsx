import NoteCard from "../components/NoteCard";
import type { Note, SetNotes } from "../types";

type TrashProps = {
  notes: Note[];
  setNotes: SetNotes;
};

function Trash({ notes, setNotes }: TrashProps) {
  const trashed = notes.filter((n) => n.isTrashed);

  return (
    <div className="mx-auto w-full max-w-6xl">
      <h2 className="text-xl font-bold pt-4 mb-6">Trash</h2>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
        {trashed.map((note) => (
          <NoteCard key={note.id} note={note} setNotes={setNotes} type="trash" />
        ))}
      </div>
    </div>
  );
}

export default Trash;
