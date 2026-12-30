"use client";

import { useSelectedLayoutSegment } from "next/navigation";

export default function NavAuth() {
  const authSegment = useSelectedLayoutSegment("auth");
  return <p>Sezione attiva: {authSegment}</p>;
}
