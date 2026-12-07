"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Admin = void 0;
const user_1 = require("./user");
class Admin extends user_1.User {
    manageNotes(notebook, action, noteId) {
        if (action === "list") {
            console.log(`Admin ${this.name} is viewing notes in "${notebook.title}"`);
            notebook.getNotes().forEach((note) => {
                console.log(`Note #${note.id} [${note.title}] by user ${note.userId}: ${note.preview()}`);
            });
            return;
        }
        if (noteId === undefined) {
            console.log("Please provide a note ID to delete.");
            return;
        }
        const removed = notebook.removeNote(noteId);
        console.log(removed
            ? `Admin ${this.name} is removing note #${noteId}`
            : `Note #${noteId} was not found`);
    }
}
exports.Admin = Admin;
