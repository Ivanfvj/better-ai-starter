import { toNextJsHandler } from "better-auth/next-js";

import { auth } from "@ai-starter/auth";

export const { GET, POST } = toNextJsHandler(auth.handler);
