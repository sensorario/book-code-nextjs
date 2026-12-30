import db from './db'

export type Note = {
  id: number
  text: string
  createdAt: string
}

export function listNotes(owner: string) {
  return db
    .prepare(
      'SELECT id, text, created_at AS createdAt FROM notes WHERE owner = ? ORDER BY id DESC',
    )
    .all(owner) as Note[]
}

export function addNote(owner: string, text: string) {
  db.prepare('INSERT INTO notes (owner, text) VALUES (?, ?)').run(owner, text)
}

export function deleteNote(owner: string, id: number) {
  return db
    .prepare('DELETE FROM notes WHERE id = ? AND owner = ?')
    .run(id, owner).changes
}
