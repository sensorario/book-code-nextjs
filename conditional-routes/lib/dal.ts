export async function getDashboardData(user: { name: string }) {
  return { message: `Dati riservati di ${user.name}` };
}
