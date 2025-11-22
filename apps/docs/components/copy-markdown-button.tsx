"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { cn } from "@/lib/utils";
import { Check, Copy } from "lucide-react";

// Custom useCopyButton hook based on official Fumadocs implementation
function useCopyButton(onCopy: () => void | Promise<void>) {
  const [checked, setChecked] = useState(false);
  const timeoutRef = useRef<NodeJS.Timeout | undefined>(undefined);

  const onClick = useCallback(async () => {
    try {
      await onCopy();
      setChecked(true);

      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current);
      }

      timeoutRef.current = setTimeout(() => {
        setChecked(false);
      }, 1500);
    } catch (error) {
      console.error("Copy failed:", error);
    }
  }, [onCopy]);

  useEffect(
    () => () => {
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current);
      }
    },
    [],
  );

  return [checked, onClick] as const;
}

interface CopyMarkdownButtonProps {
  slug?: string[];
  className?: string;
}

export function CopyMarkdownButton({
  slug,
  className,
}: CopyMarkdownButtonProps) {
  const [checked, onClick] = useCopyButton(async () => {
    const path = slug?.join("/") ?? "index";
    const response = await fetch(`/docs/${path}.mdx`);

    if (!response.ok) {
      throw new Error("Failed to fetch markdown content");
    }

    const markdown = await response.text();
    await navigator.clipboard.writeText(markdown);
  });

  return (
    <button
      aria-label={checked ? "Copied Markdown" : "Copy Markdown"}
      className={cn(
        "inline-flex items-center gap-2 rounded-md border border-gray-300 bg-white px-3 py-1.5 text-sm font-medium text-gray-700 transition-colors hover:bg-gray-50 hover:text-gray-900 focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 focus:outline-none",
        className,
      )}
      onClick={onClick}
      type="button"
    >
      {checked ? (
        <>
          <Check className="h-4 w-4 text-green-600" />
          <span>Copied!</span>
        </>
      ) : (
        <>
          <Copy className="h-4 w-4" />
          <span>Copy Markdown</span>
        </>
      )}
    </button>
  );
}
