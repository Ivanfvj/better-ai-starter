"use client";

import Link from "next/link";
import { Mail } from "lucide-react";

import { Button } from "@better-ai-starter/web/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@better-ai-starter/web/components/ui/card";
import { PATH_LOGIN } from "@better-ai-starter/web/lib/routes";

export default function VerifyEmailPage() {
  return (
    <div className="flex min-h-screen items-center justify-center p-4">
      <Card className="w-full max-w-md">
        <CardHeader className="text-center">
          <div className="bg-primary/10 mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full">
            <Mail className="text-primary h-6 w-6" />
          </div>
          <CardTitle>Check your email</CardTitle>
          <CardDescription>
            We've sent you a verification link. Click the link in the email to
            verify your account.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="bg-muted text-muted-foreground rounded-lg p-4 text-sm">
            <p className="font-medium">Didn't receive the email?</p>
            <ul className="mt-2 list-inside list-disc space-y-1">
              <li>Check your spam folder</li>
              <li>Make sure you entered the correct email</li>
              <li>Wait a few minutes and try again</li>
            </ul>
          </div>
          <Button asChild variant="outline" className="w-full">
            <Link href={PATH_LOGIN}>Back to login</Link>
          </Button>
        </CardContent>
      </Card>
    </div>
  );
}
