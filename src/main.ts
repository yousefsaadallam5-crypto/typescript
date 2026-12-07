import {User} from "./models/user"
import {Admin} from "./models/admin"
import {NoteBook} from "./models/notebook"
import {Storage} from "./utils/storage"

function main(): void {
  const user = new User(
    1,
    "Yousef",
    "yousef@mail.com",
    "1234",
    "01012345678",
    25
  )

  const admin = new Admin(
    2,
    "Sara",
    "sara@mail.com",
    "admin123",
    "01122334455",
    30
  )

  const notebook = new NoteBook(1, "My Notes")
  user.addNotebook(notebook)

  notebook.addNote("Meeting", "Discuss the project and prepare the presentation.", user)
  notebook.addNote("Shopping", "Milk and eggs", user)

  user.displayInfo()
  admin.displayInfo()

  admin.manageNotes(notebook, "list")
  admin.manageNotes(notebook, "delete", 2)

  console.log(`Notes left: ${notebook.getNotes().length}`)
  console.log(`User notebooks: ${user.getNotebooks().length}`)

  const numberStorage = new Storage<number>()
  numberStorage.addItem(10)
  numberStorage.addItem(20)
  numberStorage.removeItem(10)
  console.log("Stored numbers:", numberStorage.getAllItems())

  const userStorage = new Storage<User>()
  userStorage.addItem(user)
  console.log("Stored users:", userStorage.getAllItems().length)

  try {
    user.age = 17
  } catch (error) {
    console.log(error instanceof Error ? error.message : "Invalid age")
  }
}

main()
