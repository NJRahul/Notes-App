export const getNotes = () => {
  try {
    const data = localStorage.getItem("notes");
    return data ? JSON.parse(data) : [];
  } catch (error) {
    console.error("Failed to read notes from localStorage:", error);
    return [];
  }
};

export const saveNotes = (notes) => {
  localStorage.setItem("notes", JSON.stringify(notes));
};
