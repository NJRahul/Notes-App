import type { Dispatch, SetStateAction } from "react";

export type Note = {
  id: string;
  title: string;
  content: string;
  tags: string[];
  isPinned: boolean;
  isArchived: boolean;
  isTrashed: boolean;
  createdAt: number;
};

export type SetNotes = Dispatch<SetStateAction<Note[]>>;
