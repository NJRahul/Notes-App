import { useState } from "react";
import { v4 as uuid } from "uuid";
import type { FormEvent } from "react";
import type { Note, SetNotes } from "../types";

type NoteFormProps = {
  setNotes: SetNotes;
};

function NoteForm({ setNotes }: NoteFormProps) {
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [tags, setTags] = useState("");

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const newNote: Note = {
      id: uuid(),
      title,
      content,
      tags: tags
      .split(",")
      .map(t => t.trim())
      .filter(tag => tag !== ""),
      isPinned: false,
      isArchived: false,
      isTrashed: false,
      createdAt: Date.now()
    };

    setNotes((prev) => [newNote, ...prev]);

    setTitle("");
    setContent("");
    setTags("");
  };

  return (
    <form className="flex flex-col gap-2 mb-4"onSubmit={handleSubmit}>
      <input className="bg-[#ffffff] border-1 border-[#ebebeb] rounded-xl p-3" placeholder="Title" value={title} onChange={(e) => setTitle(e.target.value)} />
      <textarea className="bg-[#ffffff] border-1 border-[#ebebeb] rounded-xl p-3" placeholder="Content" value={content} onChange={(e) => setContent(e.target.value)} />
      <input className="bg-[#ffffff] border-1 border-[#ebebeb] rounded-xl p-3" placeholder="Tags (comma separated)" value={tags} onChange={(e) => setTags(e.target.value)} />
      <button type="submit" className="bg-blue-500 text-white p-3 rounded-xl">
        Add Note
      </button>
    </form>
  );
}

export default NoteForm;
