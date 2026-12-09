import type { Access, FieldAccess } from "payload";

type Role = "admin" | "editor";

function hasRole(user: unknown, ...roles: Role[]) {
  const role = (user as { role?: Role } | null)?.role;
  return Boolean(role && roles.includes(role));
}

/** Admins manage everything: users, orders, prices. */
export const isAdmin: Access = ({ req }) => hasRole(req.user, "admin");
export const isAdminField: FieldAccess = ({ req }) => hasRole(req.user, "admin");

/** Editors (and admins) write blog posts and manage products and media. */
export const isStaff: Access = ({ req }) => hasRole(req.user, "admin", "editor");

/**
 * Logged-in staff see drafts; the public only sees published documents.
 * Used for collections with versions.drafts enabled.
 */
export const publishedOrStaff: Access = ({ req }) =>
  hasRole(req.user, "admin", "editor") ? true : { _status: { equals: "published" } };

export const anyone: Access = () => true;
