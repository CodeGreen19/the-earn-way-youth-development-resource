"use client";
import { Session } from "better-auth";
import { use } from "react";
import { UAParser } from "ua-parser-js";
import { getSessions } from "../queries.private";

import { Monitor, Smartphone } from "lucide-react";

export function AccountSessions({
  promise,
}: {
  promise: ReturnType<typeof getSessions>;
}) {
  const sessions = use(promise);
  return (
    <div>
      <div>
        {sessions.map((session) => (
          <SessionCard key={session.id} session={session} />
        ))}
      </div>
    </div>
  );
}

function SessionCard({ session }: { session: Session }) {
  const userAgentInfo = session.userAgent ? UAParser(session.userAgent) : null;

  function getBrowserInformation() {
    if (userAgentInfo == null) return "Unknown Device";
    if (userAgentInfo.browser.name == null && userAgentInfo.os.name == null) {
      return "Unknown Device";
    }

    if (userAgentInfo.browser.name == null) return userAgentInfo.os.name;
    if (userAgentInfo.os.name == null) return userAgentInfo.browser.name;

    return `${userAgentInfo.browser.name}, ${userAgentInfo.os.name}`;
  }

  return (
    <div className="p-4 border rounded-sm">
      <div className="flex items-center gap-3">
        {userAgentInfo?.device.type === "mobile" ? <Smartphone /> : <Monitor />}
        <h1>{getBrowserInformation()}</h1>
      </div>
    </div>
  );
}
