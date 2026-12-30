'use server'

import { revalidatePath } from 'next/cache'
import { authenticatedUser } from '../../lib/dal'
import { addNote, deleteNote } from '../../lib/notes'

export async function add(formData: FormData) {
  const user = await authenticatedUser()
  const text = String(formData.get('text') ?? '').trim()

  if (text.length === 0) {
    return
  }

  addNote(user, text)
  revalidatePath('/notes')
}

export async function remove(formData: FormData) {
  const user = await authenticatedUser()
  const id = Number(formData.get('id'))

  deleteNote(user, id)
  revalidatePath('/notes')
}
