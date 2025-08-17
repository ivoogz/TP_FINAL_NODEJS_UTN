import express from 'express';
import notes_controller from '../controllers/notes.controllers.js';

const notes_router = express.Router();

notes_router.get(
    '/instructions',
    notes_controller.getIntructionsForNotes
)
notes_router.get(
    '/',
    notes_controller.getNotes
)
notes_router.get(
    '/:note_id',
    notes_controller.getNoteById
)
notes_router.post(
    '/',
    notes_controller.createNote
)
notes_router.put(
    '/:note_id',
    notes_controller.updateNoteById
)
notes_router.delete(
    '/:note_id',
    notes_controller.deleteNote
)


export default notes_router;