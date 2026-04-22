import { useState } from "react";
import NoteForm from "../components/NoteForm";
import NoteCard from "../components/NoteCard";
import type { Note, SetNotes } from "../types";

type NotesProps = {
  notes: Note[];
  setNotes: SetNotes;
};

function Notes({ notes, setNotes }: NotesProps) {
  const [search, setSearch] = useState("");
  const [tagFilter, setTagFilter] = useState("");

  const filteredNotes = notes
    .filter((n) => !n.isArchived && !n.isTrashed)
    .filter((n) =>
      n.title.toLowerCase().includes(search.toLowerCase()) ||
      n.content.toLowerCase().includes(search.toLowerCase())
    )
    .filter((n) =>
      tagFilter ? n.tags.includes(tagFilter) : true
    )
    .sort((a, b) => Number(b.isPinned) - Number(a.isPinned));

  return (
    <div>
      <h2 className="text-xl font-bold pt-4 mb-6">Notes</h2>

      <div className="flex flex-wrap gap-4 justify-start mb-4"> 
        <input className="bg-[#ffffff] border-1 border-[#ebebeb] rounded-xl p-3" placeholder="Search..." onChange={(e) => setSearch(e.target.value)} />
        <input className="bg-[#ffffff] border-1 border-[#ebebeb] rounded-xl p-3" placeholder="Filter by tag" onChange={(e) => setTagFilter(e.target.value)} />
      </div>
    
      <NoteForm setNotes={setNotes} />

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-4">
        {filteredNotes.map((note) => (
          <NoteCard key={note.id} note={note} setNotes={setNotes} />
        ))}
      </div>
    </div>
  );
}

export default Notes;
