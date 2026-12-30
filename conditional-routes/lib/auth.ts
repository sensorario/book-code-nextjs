import { cookies } from "next/headers";

export async function getUser() {
  const cookieStore = await cookies();
  const name = cookieStore.get("utente")?.value;
  return name ? { name } : null;
}
