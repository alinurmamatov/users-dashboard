import { UsersDashboard } from "@/components/users/users-dashboard";
import { getUsers } from "@/lib/dummyjson";

export const dynamic = "force-dynamic";

export default async function Home() {
  const { users } = await getUsers();

  return <UsersDashboard users={users} />;
}
