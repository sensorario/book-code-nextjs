import { cookies } from 'next/headers'
import { redirect } from 'next/navigation'
import { readSession } from './session'

export async function authenticatedUser() {
  const cookieStore = await cookies()
  const user = readSession(cookieStore.get('session')?.value)

  if (!user) {
    redirect('/login')
  }

  return user
}
