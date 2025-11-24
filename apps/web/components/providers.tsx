"use client";

import type { Route } from "next";
import type { ReactNode } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { AuthUIProvider } from "@daveyplate/better-auth-ui";
import { QueryClientProvider } from "@tanstack/react-query";
import { ReactQueryDevtools } from "@tanstack/react-query-devtools";

import { ThemeProvider } from "@better-ai-starter/web/components/theme-provider";
import { Toaster } from "@better-ai-starter/web/components/ui/sonner";
import { authClient } from "@better-ai-starter/web/lib/auth-client";
import { queryClient } from "@better-ai-starter/web/utils/trpc";

function LinkWrapper({
  href,
  children,
  className,
}: {
  href: string;
  children: ReactNode;
  className?: string;
}) {
  return (
    <Link href={href as Route} className={className}>
      {children}
    </Link>
  );
}

export default function Providers({ children }: { children: React.ReactNode }) {
  const router = useRouter();

  return (
    <ThemeProvider
      attribute="class"
      defaultTheme="system"
      disableTransitionOnChange
      enableSystem
    >
      <AuthUIProvider
        authClient={authClient}
        navigate={(path) => router.push(path as Route)}
        replace={(path) => router.replace(path as Route)}
        onSessionChange={() => router.refresh()}
        Link={LinkWrapper}
      >
        <QueryClientProvider client={queryClient}>
          {children}
          <ReactQueryDevtools />
        </QueryClientProvider>
        <Toaster richColors />
      </AuthUIProvider>
    </ThemeProvider>
  );
}
