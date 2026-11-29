import type { Localized } from "./types";

export type Community = {
  name: string;
  role?: Localized;
  confirmed: boolean;
};

// Exact names/roles are pending owner confirmation. Unconfirmed entries are NOT rendered.
export const communities: Community[] = [
  { name: "Google Developer Groups (GDG)", confirmed: false },
  { name: "Basketball club", confirmed: false },
];

export const publicCommunities = communities.filter((c) => c.confirmed);
