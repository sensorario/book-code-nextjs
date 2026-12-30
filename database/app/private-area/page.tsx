import { logOut } from '../login/actions'
import { authenticatedUser } from '../../lib/dal'

export default async function PrivateAreaPage() {
  const user = await authenticatedUser()

  return (
    <main>
      <h1>Area riservata</h1>
      <p>Benvenuta, {user}.</p>
      <form action={logOut}>
        <button type="submit">Esci</button>
      </form>
    </main>
  )
}
