import { authenticatedUser } from '../../lib/dal'
import { listNotes } from '../../lib/notes'
import { add, remove } from './actions'

export default async function NotesPage() {
  const user = await authenticatedUser()
  const notes = listNotes(user)

  return (
    <main>
      <h1>Appunti di {user}</h1>
      <form action={add}>
        <input name="text" type="text" />
        <button type="submit">Aggiungi</button>
      </form>
      <ul>
        {notes.map((note) => (
          <li key={note.id}>
            {note.text} <small>({note.createdAt})</small>
            <form action={remove}>
              <input type="hidden" name="id" value={note.id} />
              <button type="submit">Elimina</button>
            </form>
          </li>
        ))}
      </ul>
    </main>
  )
}
