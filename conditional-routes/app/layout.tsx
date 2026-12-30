import { getUser } from "@/lib/auth";
import type { ReactNode } from "react";

export default async function Layout({
  children,
  dashboard,
  login,
}: {
  children: ReactNode;
  dashboard: ReactNode;
  login: ReactNode;
}) {
  const user = await getUser();
  return (
    <html lang="it">
      <body>
        {user ? dashboard : login}
        {children}
      </body>
    </html>
  );
}
