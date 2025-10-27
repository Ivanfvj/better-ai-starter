import Link from "next/link";

export default function HomePage() {
  return (
    <main className="flex flex-1 flex-col justify-center text-center">
      <h1 className="mb-4 text-2xl font-bold">AI Starter Documentation</h1>
      <p className="text-fd-muted-foreground">
        Welcome to the documentation site. You can open{" "}
        <Link
          href="/docs"
          className="text-fd-foreground font-semibold underline"
        >
          /docs
        </Link>{" "}
        to explore the documentation.
      </p>
    </main>
  );
}
