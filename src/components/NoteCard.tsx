import type { Note, SetNotes } from "../types";

type NoteCardProps = {
  note: Note;
  setNotes: SetNotes;
  type?: "archive";
};

function NoteCard({ note, setNotes, type }: NoteCardProps) {
  const updateNote = (updates: Partial<Note>) => {
    setNotes((prev) =>
      prev.map((n) => (n.id === note.id ? { ...n, ...updates } : n))
    );
  };

  return (
    <div className="w-72 border bg-[#ffffff] border-1 border-[#ebebeb] rounded-xl p-3 shadow-[0px_0px_20px_0px_rgba(0,0,0,0.1)]">
      <h3 className="font-bold text-lg">{note.title}</h3>
      <p className="text-sm text-gray-600">{note.content}</p>
      <div className="flex gap-1 flex-wrap mt-2">
        {note.tags.map((tag: string, index: number) => (
          <span
            key={index}
            className="bg-[#E0F3FF] inline-block border-1 border-[#5DC1FF] text-xs text-[#5DC1FF] pr-2 pl-2 py-1 rounded-[12px] mt-2">
            {tag}
          </span>
       ))}
      </div>
        <div className="flex gap-2 mt-3">
          {/* NOTES PAGE */}
          {type !== "archive" && (
          <>
          <button className=" w-[150px] bg-blue-400 text-white p-2 rounded-[12px]" onClick={() => updateNote({ isPinned: !note.isPinned })}>
          Pin
          </button>

          <button className=" w-[150px] bg-yellow-500 text-white p-2 rounded-[12px]" onClick={() => updateNote({ isArchived: true })}>
          Archive
          </button>
          </>
          )}

          {/* ARCHIVE PAGE */}
          {type === "archive" && (
          <button className=" w-[150px] bg-green-500 text-white p-2 rounded-[12px]" onClick={() => updateNote({ isArchived: false })}>
          Unarchive
          </button>
          )}

          {/* DELETE (common) */}
          <button className=" w-[150px] bg-red-500 text-white p-2 rounded-[12px]" onClick={() => updateNote({ isTrashed: true })}>
          Delete
          </button>
         </div>
     </div>
  );
}

export default NoteCard;
