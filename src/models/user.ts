import type {NoteBook} from "./notebook"

export class User {
  protected readonly id: number
  public name: string
  public email: string
  private password: string
  protected phone: string
  private _age: number

  private notebooks: NoteBook[] = []

  constructor(id: number, name: string, email: string, password: string, phone: string, age: number){
    this.id = id
    this.name = name
    this.email = email
    this.password = password
    this.phone = phone
    this._age = 18
    this.age = age
  }

  public get age(): number{return this._age}

  public set age(value: number){
    if (!Number.isFinite(value) || value < 18 || value > 60){throw new Error("Age must be between 18 and 60")}
    this._age = value
  }

  public getId(): number {return this.id}
  public checkPassword(password: string): boolean {return this.password === password}

  public addNotebook(notebook: NoteBook): void {
    if (!this.notebooks.some((item) => item.id === notebook.id)) {
      this.notebooks.push(notebook)
    }
  }

  public removeNotebook(notebookId: number): boolean{
    const oldLength = this.notebooks.length
    this.notebooks = this.notebooks.filter((notebook) => notebook.id !== notebookId)
    return this.notebooks.length !== oldLength
  }

  public getNotebooks(): NoteBook[] {
    return [...this.notebooks]
  }

  public displayInfo(): void {
    console.log(
      `User Info -> Id: ${this.id}, Name: ${this.name}, Email: ${this.email}, Phone: ${this.phone}, Age: ${this.age}`
    )
  }
}
