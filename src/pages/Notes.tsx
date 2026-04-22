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
  const normalizedSearch = search.toLowerCase().trim();
  const normalizedTagFilter = tagFilter.toLowerCase().trim();

  const filteredNotes = notes
    .filter((n) => !n.isArchived && !n.isTrashed)
    .filter((n) =>
      n.title.toLowerCase().includes(normalizedSearch) ||
      n.content.toLowerCase().includes(normalizedSearch)
    )
    .filter((n) =>
      normalizedTagFilter
        ? n.tags.some((tag) => tag.toLowerCase().includes(normalizedTagFilter))
        : true
    )
    .sort((a, b) => Number(b.isPinned) - Number(a.isPinned));

  return (
    <div className="mx-auto w-full max-w-6xl">
      <h2 className="text-xl font-bold pt-4 mb-6">Notes</h2>

      <div className="mb-6 rounded-2xl border border-[#dbe7f3] bg-[#eef7ff] p-4 shadow-[0px_10px_30px_0px_rgba(102,145,184,0.12)]">
        <div className="mb-3 flex items-center justify-between gap-3">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#5c7c99]">
              Quick Find
            </p>
            <p className="text-sm text-[#4f657a]">
              Search notes or narrow them by tag.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
          <label className="rounded-xl border border-[#cfe0f0] bg-white px-4 py-3">
            <span className="mb-2 block text-xs font-semibold uppercase tracking-[0.18em] text-[#6c88a3]">
              Search
            </span>
            <input
              className="w-full border-0 bg-transparent p-0 text-sm text-[#1f2a33] outline-none"
              placeholder="Find by title or content"
              onChange={(e) => setSearch(e.target.value)}
            />
          </label>

          <label className="rounded-xl border border-[#cfe0f0] bg-white px-4 py-3">
            <span className="mb-2 block text-xs font-semibold uppercase tracking-[0.18em] text-[#6c88a3]">
              Tag Filter
            </span>
            <input
              className="w-full border-0 bg-transparent p-0 text-sm text-[#1f2a33] outline-none"
              placeholder="Example: work"
              onChange={(e) => setTagFilter(e.target.value)}
            />
          </label>
        </div>
      </div>
    
      <NoteForm setNotes={setNotes} />

      <div className="grid grid-cols-1 gap-4 mt-4 sm:grid-cols-2 xl:grid-cols-3">
        {filteredNotes.map((note) => (
          <NoteCard key={note.id} note={note} setNotes={setNotes} />
        ))}
      </div>
    </div>
  );
}

export default Notes;
