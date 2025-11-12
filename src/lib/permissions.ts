import { createAccessControl } from "better-auth/plugins/access";

import { defaultStatements, adminAc } from "better-auth/plugins/admin/access";

export const statement = {
  ...defaultStatements,
  post: ["create", "delete", "update", "view"],
} as const;
export const ac = createAccessControl(statement);

export const admin = ac.newRole({
  post: ["create", "delete", "update", "view"],
  ...adminAc.statements,
});
export const user = ac.newRole({
  post: [],
});
export const moderator = ac.newRole({
  post: ["update", "view"],
});
