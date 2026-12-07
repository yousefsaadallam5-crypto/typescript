import {Note} from "./note"
import type {User} from "./user"

export class NoteBook {
  public readonly id: number
  public title: string

  private notes: Note[]=[]
  private nextNoteId = 1

  constructor(id: number, title: string){
    this.id = id
    this.title = title
  }

  public addNote(title: string, content: string, author: User):Note {
    const note = new Note(this.nextNoteId, title, content, author)
    this.nextNoteId += 1
    this.notes.push(note)
    return note
  }

  public removeNote(noteId: number): boolean {
    const oldLength = this.notes.length
    this.notes = this.notes.filter((note) => note.id !== noteId)
    return this.notes.length !== oldLength
  }

  public getNotes(): Note[]{
    return [...this.notes]
  }
}
