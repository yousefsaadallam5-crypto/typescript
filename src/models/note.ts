import type {User} from "./user"

export class Note{
  public readonly id: number
  public title: string
  public content: string
  public readonly userId: number
  public readonly author: User

  constructor(id: number, title: string, content: string, author: User) {
    this.id = id
    this.title = title
    this.content = content
    this.author = author
    this.userId = author.getId()
  }

  public preview(length: number = 30): string {
    const safeLength = Math.max(0, Math.floor(length))
    return this.content.length > safeLength
      ? `${this.content.substring(0, safeLength)}...`
      : this.content
  }
}
