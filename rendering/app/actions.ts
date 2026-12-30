'use server'

import { updateTag } from 'next/cache'
import { setUserName } from '../lib/users'

export async function saveName(id: string, name: string) {
  setUserName(id, name)
  updateTag(`user-${id}`)
}
