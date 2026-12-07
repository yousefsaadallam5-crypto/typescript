"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Note = void 0;
class Note {
    // Association: every note has the User who created it as its author.
    constructor(id, title, content, author) {
        this.id = id;
        this.title = title;
        this.content = content;
        this.author = author;
        this.userId = author.getId();
    }
    preview(length = 30) {
        const safeLength = Math.max(0, Math.floor(length));
        return this.content.length > safeLength
            ? `${this.content.substring(0, safeLength)}...`
            : this.content;
    }
}
exports.Note = Note;
