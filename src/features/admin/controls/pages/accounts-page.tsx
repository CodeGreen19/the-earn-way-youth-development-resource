import { Suspense } from "react";
import {
  AccountProfile,
  AccountProfileSkeleton,
} from "../components/account-profile";
import { AccountSessions } from "../components/account-sessions";
import { getProfileInfo, getSessions } from "../queries.private";
import { ErrorBoundary } from "react-error-boundary";

export default async function AccountsPage() {
  const profilePromise = getProfileInfo();
  const sessionsPromise = getSessions();
  return (
    <div className="max-w-md">
      <section className="pb-3">
        <h1 className="my-4 text-muted-foreground">Profile</h1>
        <ErrorBoundary fallback={<div>Error</div>}>
          <Suspense fallback={<AccountProfileSkeleton />}>
            <AccountProfile promise={profilePromise} />
          </Suspense>
        </ErrorBoundary>
      </section>
      <section>
        <h1 className="my-6 text-muted-foreground">Sessions</h1>
        <ErrorBoundary fallback={<div>Error</div>}>
          <Suspense fallback={<div>Loading...</div>}>
            <AccountSessions promise={sessionsPromise} />
          </Suspense>
        </ErrorBoundary>
      </section>
    </div>
  );
}
