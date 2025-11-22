"use client";

import Link from "next/link";

import { ModeToggle } from "@better-ai-starter/web/components/mode-toggle";
import UserMenu from "@better-ai-starter/web/components/user-menu";
import {
  PATH_AI_CHAT,
  PATH_DASHBOARD,
  PATH_HOME,
} from "@better-ai-starter/web/lib/routes";

export default function Header() {
  const links = [
    { to: PATH_HOME, label: "Home" },
    { to: PATH_DASHBOARD, label: "Dashboard" },
    { to: PATH_AI_CHAT, label: "AI Chat" },
  ] as const;

  return (
    <div>
      <div className="flex flex-row items-center justify-between px-2 py-1">
        <nav className="flex gap-4 text-lg">
          {links.map(({ to, label }) => (
            <Link href={to} key={to}>
              {label}
            </Link>
          ))}
        </nav>
        <div className="flex items-center gap-2">
          <ModeToggle />
          <UserMenu />
        </div>
      </div>
      <hr />
    </div>
  );
}
