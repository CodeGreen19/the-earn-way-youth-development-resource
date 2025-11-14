"use client";

import { Button } from "@/components/ui/button";
import { LoadingSwap } from "@/components/ui/loading-swap";
import { Skeleton } from "@/components/ui/skeleton";
import { authClient } from "@/lib/auth-client";
import Link from "next/link";
import { Fragment, useTransition } from "react";

export default function Navbar() {
  const { isPending, data } = authClient.useSession();
  const [isLoggingOut, startTransition] = useTransition();
  return (
    <div className="h-20 flex items-center justify-between border-b px-4">
      <h2>Logo</h2>
      <div className="space-x-2">
        {isPending ? (
          <div className="flex items-center gap-2">
            <Skeleton className="h-10 w-20" />
            <Skeleton className="h-10 w-24" />
          </div>
        ) : data ? (
          <Fragment>
            <Button
              onClick={() => {
                startTransition(async () => {
                  await authClient.signOut();
                });
              }}
              variant={"outline"}
            >
              <LoadingSwap isLoading={isLoggingOut}>Sign out</LoadingSwap>
            </Button>

            <Link href={"/admin/status/overviews"}>
              <Button>Dashboard</Button>
            </Link>
          </Fragment>
        ) : (
          <Fragment>
            <Link href={"/sign-in"}>
              <Button>Sign In</Button>
            </Link>
          </Fragment>
        )}
      </div>
    </div>
  );
}
