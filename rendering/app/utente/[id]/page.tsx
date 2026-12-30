import { Suspense } from 'react'
import { cacheLife, cacheTag } from 'next/cache'
import { findUser } from '../../../lib/users'
import { saveName } from '../../actions'

async function getUserName(id: string) {
  'use cache'
  cacheLife('hours')
  cacheTag(`user-${id}`)
  return findUser(id) ?? 'sconosciuto'
}

async function Utente({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params
  const name = await getUserName(id)
  return (
    <>
      <h1>Utente {id}: {name}</h1>
      <form action={saveName.bind(null, id, 'Nuovo nome')}>
        <button type="submit">Cambia nome</button>
      </form>
    </>
  )
}

export default function Page({ params }: { params: Promise<{ id: string }> }) {
  return (
    <Suspense fallback={<p>Caricamento...</p>}>
      <Utente params={params} />
    </Suspense>
  )
}
