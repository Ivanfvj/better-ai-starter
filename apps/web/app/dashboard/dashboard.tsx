"use client";

import { trpc } from "@/utils/trpc";
import { useQuery } from "@tanstack/react-query";

export default function Dashboard() {
  const privateData = useQuery(trpc.privateData.queryOptions());

  return (
    <>
      <p>API: {privateData.data?.message}</p>
    </>
  );
}
