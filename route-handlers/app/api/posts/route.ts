import { NextRequest, NextResponse } from "next/server";
import { getPosts } from "@/lib/data";

export async function GET(request: NextRequest) {
  const category = request.nextUrl.searchParams.get('category');
  const posts = await getPosts({ category });
  return NextResponse.json(posts);
}
