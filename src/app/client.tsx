"use client";
import { useTRPC } from "@/trpc/client";
import { useSuspenseQuery } from "@tanstack/react-query";
import { UserNav } from "@/features/auth/components/user-nav";

export function Client() {
  const trpc = useTRPC();
  const { data: users } = useSuspenseQuery(trpc.getUsers.queryOptions());

  return (
    <div className="min-h-screen bg-background">
      <header className="border-b">
        <div className="container mx-auto flex h-16 items-center justify-between px-4">
          <h1 className="text-xl font-bold">NodeFlow</h1>
          <UserNav />
        </div>
      </header>
      <main className="container mx-auto p-4">
        <div className="rounded-lg border p-6">
          <h2 className="mb-4 text-2xl font-semibold">Users</h2>
          <pre className="rounded-md bg-muted p-4">
            {JSON.stringify(users, null, 2)}
          </pre>
        </div>
      </main>
    </div>
  );
}
