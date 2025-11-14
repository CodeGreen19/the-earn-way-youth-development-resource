"use cache: private";

import { auth } from "@/lib/auth";
import { headers } from "next/headers";
import { redirect } from "next/navigation";

export async function getProfileInfo() {
  const account = await auth.api.getSession({ headers: await headers() });
  if (!account) {
    redirect("/sign-in");
  }
  return {
    name: account.user.name,
    email: account.user.email,
    image: account.user.image,
  };
}
export async function getSessions() {
  const sessions = await auth.api.listSessions({ headers: await headers() });
  if (!sessions) {
    redirect("/sign-in");
  }
  return sessions;
}
