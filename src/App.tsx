import { useState, useEffect } from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Notes from "./pages/Notes";
import Archive from "./pages/Archive";
import Trash from "./pages/Trash";
import Navbar from "./components/Navbar";
import { getNotes, saveNotes } from "./utils/localStorage";

function App() {
  const [notes, setNotes] = useState(() => getNotes());

  useEffect(() => {
    saveNotes(notes);
  }, [notes]);

  return (
    <Router>
      <div className="min-h-screen bg-[#FAFAFA]">
        <Navbar />
        <main className="w-full px-4 py-6">
          <Routes>
            <Route path="/" element={<Notes notes={notes} setNotes={setNotes} />} />
            <Route path="/archive" element={<Archive notes={notes} setNotes={setNotes} />} />
            <Route path="/trash" element={<Trash notes={notes} setNotes={setNotes} />} />
          </Routes>
        </main>
      </div>
    </Router>
  );
}

export default App;
