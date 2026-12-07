# Assignment 14 – TypeScript OOP

## Install and run

```bash
npm install
npm start
```

## Compile TypeScript

```bash
npm run build
```

## Project structure

- `src/models/user.ts` – User class, access modifiers, age validation, aggregation with NoteBook.
- `src/models/admin.ts` – Admin inherits from User and manages notes.
- `src/models/note.ts` – Note class, preview method, association with its author.
- `src/models/notebook.ts` – NoteBook class, composition with Note.
- `src/utils/storage.ts` – Generic Storage<T> class.
- `src/main.ts` – Demonstrates all required functionality.

## UML relationships

- Inheritance: `Admin` extends `User`.
- Composition: `NoteBook` owns and creates its `Note` objects.
- Aggregation: `User` keeps references to separately created `NoteBook` objects.
- Association: each `Note` has an `author` reference to a `User`.
