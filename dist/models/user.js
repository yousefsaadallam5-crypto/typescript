"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.User = void 0;
class User {
    constructor(id, name, email, password, phone, age) {
        // Aggregation: User stores references to independently created notebooks.
        this.notebooks = [];
        this.id = id;
        this.name = name;
        this.email = email;
        this.password = password;
        this.phone = phone;
        this._age = 18;
        this.age = age;
    }
    get age() {
        return this._age;
    }
    set age(value) {
        if (!Number.isFinite(value) || value < 18 || value > 60) {
            throw new Error("Age must be between 18 and 60");
        }
        this._age = value;
    }
    getId() {
        return this.id;
    }
    checkPassword(password) {
        return this.password === password;
    }
    addNotebook(notebook) {
        if (!this.notebooks.some((item) => item.id === notebook.id)) {
            this.notebooks.push(notebook);
        }
    }
    removeNotebook(notebookId) {
        const oldLength = this.notebooks.length;
        this.notebooks = this.notebooks.filter((notebook) => notebook.id !== notebookId);
        return this.notebooks.length !== oldLength;
    }
    getNotebooks() {
        // Return a copy so callers cannot directly change the internal collection.
        return [...this.notebooks];
    }
    displayInfo() {
        console.log(`User Info -> Id: ${this.id}, Name: ${this.name}, Email: ${this.email}, Phone: ${this.phone}, Age: ${this.age}`);
    }
}
exports.User = User;
