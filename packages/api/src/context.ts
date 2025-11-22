import type { Auth, BetterAuthOptions } from "better-auth";
import type { NextRequest } from "next/server";

export async function createContext(
  req: NextRequest,
  auth: Auth<BetterAuthOptions>,
) {
  const session = await auth.api.getSession({
    headers: req.headers,
  });
  return {
    session,
  };
}

export type Context = Awaited<ReturnType<typeof createContext>>;
