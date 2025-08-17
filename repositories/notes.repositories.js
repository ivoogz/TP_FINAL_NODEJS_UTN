import Notes from "../models/notesModels.js";

class NotesRpositories {
    async getNotes() {
        const notes = await Notes.find();
        return notes;
    }
    async getNoteById(note_id) {
        const note = await Notes.findById(note_id);
        return note;
    }
    async createNote(title, content) {
        const newNote = new Notes({ title, content });
        return await newNote.save();

    }
    async updateNoteById(note_id, title, content) {
        const updatedNote = await Notes.findByIdAndUpdate(
            note_id,
            { title, content },
            { new: true }
        );
        return updatedNote;
    }
    async deleteNoteById(note_id) {
        await Notes.findByIdAndDelete(note_id);
    }
}

const notes_repositories = new NotesRpositories()

export default notes_repositories;