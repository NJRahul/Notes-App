import NoteCard from "../components/NoteCard";
import type { Note, SetNotes } from "../types";

type ArchiveProps = {
  notes: Note[];
  setNotes: SetNotes;
};

function Archive({ notes, setNotes }: ArchiveProps) {
  const archived = notes.filter((n) => n.isArchived && !n.isTrashed);

  return (
    <div>
      <h2 className="text-xl font-bold pt-4 mb-6">Archive</h2>

      {/* 👇 APPLY GRID HERE */}
      <div className="flex flex-wrap gap-4 justify-start mb-4">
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
