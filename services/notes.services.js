import notes_repositories from "../repositories/notes.repositories.js";

class NotesServices {
    async getNotes() {
        return await notes_repositories.getNotes();
    }

    async getNoteById(note_id) {
        return await notes_repositories.getNoteById(note_id);
    }

    async createNote(title, content) {
        return await notes_repositories.createNote(title, content);
    }

    async updateNoteById(note_id, title, content) {
        return await notes_repositories.updateNoteById(note_id, title, content);
    }

    async deleteNoteById(note_id) {
        return await notes_repositories.deleteNoteById(note_id);
    }
}

const notes_services = new NotesServices();

export default notes_services;