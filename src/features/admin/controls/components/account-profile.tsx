"use client";

import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { getProfileInfo } from "../queries.private";
import { Skeleton } from "@/components/ui/skeleton";
import { use } from "react";
export function AccountProfile({
  promise,
}: {
  promise: ReturnType<typeof getProfileInfo>;
}) {
  const profileInfo = use(promise);
  return (
    <div className="flex items-center gap-3">
      <Avatar className="h-12 w-12 rounded-sm">
        <AvatarImage src={profileInfo.image ?? ""} alt={profileInfo.name} />
        <AvatarFallback className="rounded-sm">CN</AvatarFallback>
      </Avatar>
      <div className="grid flex-1 text-left text-md leading-tight">
        <span className="truncate font-medium">{profileInfo.name}</span>
        <span className="truncate text-sm">{profileInfo.email}</span>
      </div>
    </div>
  );
}

export function AccountProfileSkeleton() {
  return (
    <div className="flex items-center gap-3">
      <Skeleton className="h-12 w-12 rounded-sm"></Skeleton>
      <div className="grid flex-1 gap-2">
        <Skeleton className="h-4 w-40"></Skeleton>
        <Skeleton className="h-4 w-52"></Skeleton>
      </div>
    </div>
  );
}
