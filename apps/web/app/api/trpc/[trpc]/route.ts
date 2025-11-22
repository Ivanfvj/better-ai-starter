import type { NextRequest } from "next/server";
import { fetchRequestHandler } from "@trpc/server/adapters/fetch";

import { createContext } from "@better-ai-starter/api/context";
import { appRouter } from "@better-ai-starter/api/routers";
import { auth } from "@better-ai-starter/web/lib/auth";

function handler(req: NextRequest) {
  return fetchRequestHandler({
    endpoint: "/api/trpc",
    req,
    router: appRouter,
    createContext: () => createContext(req, auth),
  });
}
export { handler as GET, handler as POST };
