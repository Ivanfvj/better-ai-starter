import { headers } from "next/headers";
import { redirect } from "next/navigation";
import Dashboard from "@/app/dashboard/dashboard";

import { auth } from "@ai-starter/auth";

export default async function DashboardPage() {
  const session = await auth.api.getSession({
    headers: await headers(),
  });

  if (!session?.user) {
    redirect("/login");
  }

  return (
    <div>
      <h1>Dashboard</h1>
      <p>Welcome {session.user.name}</p>
      <Dashboard />
    </div>
  );
}
