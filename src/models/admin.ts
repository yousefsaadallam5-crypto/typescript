import {User} from "./user"
import type {NoteBook} from "./notebook"

export class Admin extends User {
  public manageNotes(
    notebook: NoteBook,
    action: "list" | "delete",
    noteId?: number
  ): void{
    if (action === "list"){
      console.log(`Admin ${this.name} is viewing notes in "${notebook.title}"`)
      notebook.getNotes().forEach((note) => {
        console.log(`Note #${note.id} [${note.title}] by user ${note.userId}: ${note.preview()}`)
      })
      return
    }

    if (noteId === undefined){
      console.log("Please provide a note ID to delete.")
      return
    }

    const removed = notebook.removeNote(noteId)
    console.log(
      removed
        ? `Admin ${this.name} is removing note #${noteId}`
        : `Note #${noteId} was not found`
    )
  }
}
