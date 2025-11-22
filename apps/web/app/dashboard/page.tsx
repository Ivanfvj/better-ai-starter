import { headers } from "next/headers";
import { redirect } from "next/navigation";

import Dashboard from "@better-ai-starter/web/app/dashboard/dashboard";
import { auth } from "@better-ai-starter/web/lib/auth";
import { PATH_LOGIN } from "@better-ai-starter/web/lib/routes";

export default async function DashboardPage() {
  const session = await auth.api.getSession({
    headers: await headers(),
  });

  if (!session?.user) {
    redirect(PATH_LOGIN);
  }

  return (
    <div>
      <h1>Dashboard</h1>
      <p>Welcome {session.user.name}</p>
      <Dashboard />
    </div>
  );
}
