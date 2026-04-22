import NoteCard from "../components/NoteCard";
import type { Note, SetNotes } from "../types";

type ArchiveProps = {
  notes: Note[];
  setNotes: SetNotes;
};

function Archive({ notes, setNotes }: ArchiveProps) {
  const archived = notes.filter((n) => n.isArchived && !n.isTrashed);

  return (
    <div className="mx-auto w-full max-w-6xl">
      <h2 className="text-xl font-bold pt-4 mb-6">Archive</h2>

      <div className="grid grid-cols-1 gap-4 mb-4 sm:grid-cols-2 xl:grid-cols-3">
        {archived.map((note) => (
          <NoteCard
            key={note.id}
            note={note}
            setNotes={setNotes}
            type="archive"
          />
        ))}
      </div>
    </div>
  );
}

export default Archive;
