"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.NoteBook = void 0;
const note_1 = require("./note");
class NoteBook {
    constructor(id, title) {
        // Composition: notes are created and managed inside their NoteBook.
        this.notes = [];
        this.nextNoteId = 1;
        this.id = id;
        this.title = title;
    }
    addNote(title, content, author) {
        const note = new note_1.Note(this.nextNoteId, title, content, author);
        this.nextNoteId += 1;
        this.notes.push(note);
        return note;
    }
    removeNote(noteId) {
        const oldLength = this.notes.length;
        this.notes = this.notes.filter((note) => note.id !== noteId);
        return this.notes.length !== oldLength;
    }
    getNotes() {
        // Return a copy to protect the notebook's internal notes array.
        return [...this.notes];
    }
}
exports.NoteBook = NoteBook;
