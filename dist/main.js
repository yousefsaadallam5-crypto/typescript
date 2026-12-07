"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const user_1 = require("./models/user");
const admin_1 = require("./models/admin");
const notebook_1 = require("./models/notebook");
const storage_1 = require("./utils/storage");
function main() {
    const user = new user_1.User(1, "Ahmed", "ahmed@mail.com", "1234", "01012345678", 25);
    const admin = new admin_1.Admin(2, "Sara", "sara@mail.com", "admin123", "01122334455", 30);
    // Aggregation: create the notebook separately, then assign it to the user.
    const notebook = new notebook_1.NoteBook(1, "My Notes");
    user.addNotebook(notebook);
    // Composition + Association: the notebook creates notes, each note has an author.
    notebook.addNote("Meeting", "Discuss the project and prepare the presentation.", user);
    notebook.addNote("Shopping", "Milk and eggs", user);
    user.displayInfo();
    admin.displayInfo();
    admin.manageNotes(notebook, "list");
    admin.manageNotes(notebook, "delete", 2);
    console.log(`Notes left: ${notebook.getNotes().length}`);
    console.log(`User notebooks: ${user.getNotebooks().length}`);
    // Generics: Storage can store values of different declared types.
    const numberStorage = new storage_1.Storage();
    numberStorage.addItem(10);
    numberStorage.addItem(20);
    numberStorage.removeItem(10);
    console.log("Stored numbers:", numberStorage.getAllItems());
    const userStorage = new storage_1.Storage();
    userStorage.addItem(user);
    console.log("Stored users:", userStorage.getAllItems().length);
    // Age validation test: invalid age is caught, so the program keeps running.
    try {
        user.age = 17;
    }
    catch (error) {
        console.log(error instanceof Error ? error.message : "Invalid age");
    }
}
main();
