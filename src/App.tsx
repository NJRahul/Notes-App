import { useEffect, useState } from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Notes from "./pages/Notes";
import Archive from "./pages/Archive";
import Trash from "./pages/Trash";
import Navbar from "./components/Navbar";
import { getNotes, saveNotes } from "./utils/localStorage";
import type { Note } from "./types";

function App() {
  const [notes, setNotes] = useState<Note[]>(() => getNotes());

  useEffect(() => {
    saveNotes(notes);
  }, [notes]);

  return (
    <Router>
      <div className="md:1440px min-h-screen flex items-center bg-[#FAFAFA] flex-col">
      <Navbar />
      <Routes>
        <Route path="/" element={<Notes notes={notes} setNotes={setNotes} />} />
        <Route path="/archive" element={<Archive notes={notes} setNotes={setNotes} />} />
        <Route path="/trash" element={<Trash notes={notes} setNotes={setNotes} />} />
      </Routes>
      </div>
    </Router>
  );
}

export default App;
