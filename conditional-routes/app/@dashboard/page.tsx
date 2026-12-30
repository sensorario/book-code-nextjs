import { getUser } from "@/lib/auth";
import { getDashboardData } from "@/lib/dal";

export default async function DashboardPage() {
  const user = await getUser();
  if (!user) {
    return null;
  }

  const data = await getDashboardData(user);
  return <p>{data.message}</p>;
}
