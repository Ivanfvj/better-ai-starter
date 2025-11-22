import { toNextJsHandler } from "better-auth/next-js";

import { auth } from "@better-ai-starter/web/lib/auth";

export const { GET, POST } = toNextJsHandler(auth.handler);
