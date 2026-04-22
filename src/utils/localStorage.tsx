import type { Note } from "../types";

export const getNotes = (): Note[] => {
  try {
    const data = localStorage.getItem("notes");
    return data ? (JSON.parse(data) as Note[]) : [];
  } catch (error) {
    console.error("Failed to read notes from localStorage:", error);
    return [];
  }
};

export const saveNotes = (notes: Note[]) => {
  localStorage.setItem("notes", JSON.stringify(notes));
};
