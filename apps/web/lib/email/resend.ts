import { Resend } from "resend";

import { env } from "@better-ai-starter/web/env";

const resend = env.RESEND_API_KEY ? new Resend(env.RESEND_API_KEY) : null;

export default resend;
