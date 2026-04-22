import type { Note, SetNotes } from "../types";

type TrashProps = {
  notes: Note[];
  setNotes: SetNotes;
};

function Trash({ notes, setNotes }: TrashProps) {
  const trashed = notes.filter((n) => n.isTrashed);

  const restore = (id: string) => {
    setNotes((prev) =>
      prev.map((n) => (n.id === id ? { ...n, isTrashed: false } : n))
    );
  };

  const permanentDelete = (id: string) => {
    setNotes((prev) => prev.filter((n) => n.id !== id));
  };

  return (
    <div>
      <h2 className="text-xl font-bold pt-4 mb-6">Trash</h2>
      <div className="flex flex-wrap gap-4 justify-start">
        {trashed.map((note) => (
        <div className="bg-[#ffffff] border-1 border-[#ebebeb] rounded-xl p-3 shadow-[0px_0px_20px_0px_rgba(0,0,0,0.1)]" key={note.id}>
          <h3 className="mb-[16px]">{note.title}</h3>
          <button className="w-[150px] bg-green-500 text-white p-2 rounded-[12px] mr-2" onClick={() => restore(note.id)}>Restore</button>
          <button className="w-[150px] bg-red-500 text-white p-2 rounded-[12px]" onClick={() => permanentDelete(note.id)}>Delete Forever</button>
        </div>
      ))}
       </div>
    </div>
  );
}

export default Trash;
