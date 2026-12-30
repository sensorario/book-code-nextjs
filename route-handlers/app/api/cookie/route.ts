import { cookies } from 'next/headers';

export async function GET(request: Request) {
  const cookieStore = await cookies();
  const token = cookieStore.get('token')?.value ?? 'none';

  return new Response(`Token: ${token}`, { status: 200 });
}
