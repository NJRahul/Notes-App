import type { Note, SetNotes } from "../types";

type NoteCardProps = {
  note: Note;
  setNotes: SetNotes;
  type?: "archive" | "trash";
};

function NoteCard({ note, setNotes, type }: NoteCardProps) {
  const updateNote = (updates: Partial<Note>) => {
    setNotes((prev) =>
      prev.map((n) => (n.id === note.id ? { ...n, ...updates } : n))
    );
  };

  const deletePermanently = () => {
    setNotes((prev) => prev.filter((n) => n.id !== note.id));
  };

  return (
    <div
      className={`border bg-[#ffffff] border-1 rounded-xl p-3 shadow-[0px_0px_20px_0px_rgba(0,0,0,0.1)] ${
        note.isPinned
          ? "border-[#7cc7ff] ring-2 ring-[#dff2ff]"
          : "border-[#ebebeb]"
      }`}
    >
      <div className="mb-2 flex items-start justify-between gap-3">
        <h3 className="font-bold text-lg">{note.title}</h3>
        {note.isPinned && (
          <span className="shrink-0 rounded-full bg-[#e7f6ff] px-3 py-1 text-xs font-semibold uppercase tracking-[0.16em] text-[#1683c7]">
            Pinned
          </span>
        )}
      </div>
      <p className="text-sm text-gray-600">{note.content}</p>

      <div className="flex gap-1 flex-wrap mt-2">
        {note.tags.map((tag: string, index: number) => (
          <span
            key={index}
            className="bg-[#E0F3FF] inline-block border-1 border-[#5DC1FF] text-xs text-[#5DC1FF] pr-2 pl-2 py-1 rounded-[12px] mt-2"
          >
            {tag}
          </span>
        ))}
      </div>

      <div className="flex gap-2 mt-3 flex-wrap">
        {type !== "archive" && type !== "trash" && (
          <>
            <button
              className="min-w-[140px] flex-1 bg-blue-400 text-white p-2 rounded-[12px]"
              onClick={() => updateNote({ isPinned: !note.isPinned })}
            >
              {note.isPinned ? "Unpin" : "Pin"}
            </button>

            <button
              className="min-w-[140px] flex-1 bg-yellow-500 text-white p-2 rounded-[12px]"
              onClick={() => updateNote({ isArchived: true })}
            >
              Archive
            </button>
          </>
        )}

        {type === "archive" && (
          <button
            className="min-w-[140px] flex-1 bg-green-500 text-white p-2 rounded-[12px]"
            onClick={() => updateNote({ isArchived: false })}
          >
            Unarchive
          </button>
        )}

        {type === "trash" && (
          <button
            className="min-w-[140px] flex-1 bg-green-500 text-white p-2 rounded-[12px]"
            onClick={() => updateNote({ isTrashed: false })}
          >
            Restore
          </button>
        )}

        {type !== "trash" && (
          <button
            className="min-w-[140px] flex-1 bg-red-500 text-white p-2 rounded-[12px]"
            onClick={() => updateNote({ isTrashed: true })}
          >
            Delete
          </button>
        )}

        {type === "trash" && (
          <button
            className="min-w-[140px] flex-1 bg-red-500 text-white p-2 rounded-[12px]"
            onClick={deletePermanently}
          >
            Delete Forever
          </button>
        )}
      </div>
    </div>
  );
}

export default NoteCard;
