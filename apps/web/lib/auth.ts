import type { BetterAuthOptions } from "better-auth";
import { render } from "@react-email/render";
import { betterAuth } from "better-auth";
import { prismaAdapter } from "better-auth/adapters/prisma";
import { nextCookies } from "better-auth/next-js";

import prisma from "@better-ai-starter/db";
import { PasswordResetEmail } from "@better-ai-starter/web/emails/password-reset";
import { env } from "@better-ai-starter/web/env";
import resend from "@better-ai-starter/web/lib/email/resend";

export const auth = betterAuth<BetterAuthOptions>({
  database: prismaAdapter(prisma, {
    provider: "postgresql",
  }),
  secret: env.BETTER_AUTH_SECRET,
  baseURL: env.BETTER_AUTH_URL,
  trustedOrigins: [env.CORS_ORIGIN],
  session: {
    expiresIn: 60 * 60 * 24 * 7, // 7 days
    updateAge: 60 * 60 * 24, // 1 day (update session expiry after 1 day of inactivity)
    cookieCache: {
      enabled: true,
      maxAge: 5 * 60, // 5 minutes
    },
  },
  emailAndPassword: {
    enabled: true,
    requireEmailVerification: false,
    sendResetPassword: async ({ user, url }) => {
      if (resend && env.RESEND_FROM_EMAIL) {
        try {
          const emailHtml = await render(
            PasswordResetEmail({
              userEmail: user.email,
              resetURL: url,
            }),
          );

          await resend.emails.send({
            from: env.RESEND_FROM_EMAIL,
            to: user.email,
            subject: "Reset your password",
            html: emailHtml,
          });
          console.log(`Password reset email sent to ${user.email}`);
        } catch (error) {
          console.error("Failed to send password reset email:", error);
          throw new Error("Failed to send password reset email");
        }
      } else {
        // Fallback: Just log the URL (for development)
        console.log(`Password reset URL for ${user.email}: ${url}`);
        console.log(
          "Note: Configure RESEND_API_KEY and RESEND_FROM_EMAIL to send actual emails",
        );
      }
      return Promise.resolve();
    },
  },
  socialProviders: {
    ...(env.GOOGLE_CLIENT_ID && env.GOOGLE_CLIENT_SECRET
      ? {
          google: {
            clientId: env.GOOGLE_CLIENT_ID,
            clientSecret: env.GOOGLE_CLIENT_SECRET,
          },
        }
      : {}),
    ...(env.GITHUB_CLIENT_ID && env.GITHUB_CLIENT_SECRET
      ? {
          github: {
            clientId: env.GITHUB_CLIENT_ID,
            clientSecret: env.GITHUB_CLIENT_SECRET,
          },
        }
      : {}),
  },
  rateLimit: {
    enabled: true,
    window: 60, // 1 minute
    max: 10, // 10 requests per minute
  },
  plugins: [nextCookies()],
});
