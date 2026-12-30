import NavAuth from "./NavAuth";

export default function RootLayout({
  children,
  auth,
  analytics,
}: {
  children: React.ReactNode;
  auth: React.ReactNode;
  analytics: React.ReactNode;
}) {
  return (
    <html lang="it">
      <body>
        <h1>Layout principale</h1>
        <NavAuth />
        {auth}
        {analytics}
        <div>{children}</div>
      </body>
    </html>
  );
}
