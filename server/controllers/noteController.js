import { findAllNotes, insertNote, deleteNoteById } from "../models/noteModel.js"

export async function listNotes(req, res) {
    res.json(await findAllNotes());
}

export async function addNote(req, res) {
    const { title, content } = req.body;

    if (!title || !title.trim()) {
        return res.status(400).json({ error: "Title is required" });
    }

    if (!content || !content.trim()) {
        return res.status(400).json({ error: "Content is required" });
    }

    const savedNote = await insertNote(title, content);
    res.status(201).json(savedNote);
}

export async function deleteNote(req, res) {
    const id = req.params.id;   
    
    const deletedNote = await deleteNoteById(id);

    if (!deletedNote) {
        return res.status(404).json({ error: "Note not found" });
    }

    res.status(204).end();
}