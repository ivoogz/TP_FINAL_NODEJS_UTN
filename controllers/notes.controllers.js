import { response } from "express";
import notes_services from "../services/notes.services.js";

class notesController {
    async getNotes(request, response) {
        const notes = await notes_services.getNotes()
        return response.json({
            status: 'success',
            data: notes
        });
    }

    async getNoteById(request, response) {
        const note_id = request.params.note_id;
        const notes = await notes_services.getNoteById(note_id)
        return response.json({
            status: 'success',
            data: notes
        });
    }

    async createNote(request, response) {
        const title = request.body.title;
        const content = request.body.content;
        const newNote = await notes_services.createNote(title, content);
        return response.json({
            status: 'success',
            data: newNote
        });
    }

    async updateNoteById(request, response) {
        const note_id = request.params.note_id;
        const { title, content } = request.body;
        const newNote = await notes_services.updateNoteById(note_id, title, content);
        return response.json({
            status: 'success',
            data: newNote
        });
    }

    async deleteNote(request, response) {
        const note_id = request.params.note_id;
        const notes = await notes_services.deleteNoteById(note_id)
        return response.json({
            status: 'success',
            data: notes
        });
    }
    async getIntructionsForNotes(request, response) {
        const instructions = `
        1. Use GET /api/notes to retrieve all notes.
        2. Use GET /api/notes/:note_id to retrieve a specific note by ID.
        3. Use POST /api/notes to create a new note with title and content.
        4. Use PUT /api/notes/:note_id to update an existing note by ID.
        5. Use DELETE /api/notes/:note_id to delete a note by ID.
        `;
        response.json(instructions); 
    }       
}

const notes_controller = new notesController();

export default notes_controller;