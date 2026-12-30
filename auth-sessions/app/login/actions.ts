'use server'

import { cookies } from 'next/headers'
import { redirect } from 'next/navigation'
import { createSession } from '../../lib/session'
import { verifyCredentials } from '../../lib/users'

export type LoginState = {
  error?: string
}

export async function logIn(
  previousState: LoginState,
  formData: FormData,
): Promise<LoginState> {
  const user = String(formData.get('user') ?? '')
  const password = String(formData.get('password') ?? '')

  if (!verifyCredentials(user, password)) {
    return { error: 'Utente o password non validi.' }
  }

  const cookieStore = await cookies()
  cookieStore.set('session', createSession(user), {
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    sameSite: 'lax',
    path: '/',
    maxAge: 60 * 60 * 24,
  })

  redirect('/private-area')
}

export async function logOut() {
  const cookieStore = await cookies()
  cookieStore.delete('session')
  redirect('/login')
}
