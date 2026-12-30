import { NextRequest, NextResponse } from "next/server";
import { authenticate } from "@/lib/data";

export async function POST(request: NextRequest) {
  const { username, password } = await request.json();
  const token = await authenticate(username, password);

  if (!token) {
    return NextResponse.json({ error: 'Credenziali non valide' }, { status: 401 });
  }

  return NextResponse.json({ token });
}
